# Build the React site, embed it, and produce bin/slides.
.PHONY: frontend embed build build-linux deploy

frontend:
	bun run build

embed: frontend
	rm -rf internal/web/dist
	mkdir -p internal/web/dist
	cp -R apps/site/dist/. internal/web/dist/

build: embed
	mkdir -p bin
	CGO_ENABLED=0 go build -o bin/slides ./cmd/slides

# oracle-vm is aarch64 Linux.
build-linux: embed
	mkdir -p bin
	CGO_ENABLED=0 GOOS=linux GOARCH=arm64 go build -o bin/slides-linux-arm64 ./cmd/slides

# oracle-vm runs the Go server as the Aquifer app `slides`
# (slides.microapps.space). aq health-checks the new release and rolls back on
# failure. Settings live in Aquifer's vault: `aq secret set slides NAME`.
SHA := $(shell git rev-parse --short HEAD)
deploy: build-linux
	test -z "$$(git status --porcelain)" # Deploy only committed code.
	scp bin/slides-linux-arm64 oracle-vm:/tmp/slides-$(SHA)
	ssh oracle-vm aq deploy slides /tmp/slides-$(SHA); status=$$?; ssh oracle-vm unlink /tmp/slides-$(SHA); exit $$status
	ssh oracle-vm aq status slides
