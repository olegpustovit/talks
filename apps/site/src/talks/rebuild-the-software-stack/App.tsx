import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import { Deck, Slide, SpeakerNote, useDeck, useSlideIsActive } from "@talks/slide-engine";
import { S, designSystemHTML, drawMods, gfInit, gfTick, reduced, slideHTML } from "./deck";
import { NOTES } from "./notes";
import { talkTheme } from "./theme";
import "./talk.css";

type SlideData = { h?: string; name?: string; alt?: string | string[]; big?: string };

// Rendered once: every slide's markup is static; only its classes change.
const HTML: string[] = S.map((d: unknown, i: number) => slideHTML(d, i + 1));
const TITLES: string[] = (S as SlideData[]).map((d) =>
  (d.h ?? d.name ?? [d.alt ?? []].flat()[0] ?? d.big ?? "").replace(/<br>/g, " "),
);
// Glyph fields were seeded in document order: the cover's first, then the design sheet's.
const GF_SEED = { slide: 11, design: 108 };

/** Glyph fields mutate every 140 ms while visible. */
function useGlyphFields(root: RefObject<HTMLElement>, seed: number, running: boolean) {
  useEffect(() => {
    const fields = [...(root.current?.querySelectorAll<HTMLElement & { _g?: unknown }>(".gf") ?? [])];
    fields.forEach((el, k) => el._g || gfInit(el, seed + k * 97));
    if (!running || reduced || fields.length === 0) return;
    const id = window.setInterval(() => fields.forEach(gfTick), 140);
    return () => window.clearInterval(id);
  }, [root, seed, running]);
}

function SlideBody({ index }: { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const active = useSlideIsActive();
  const deck = useDeck();
  const toggleDesign = deck.toggleDesign;

  // Entrance animations hang off .on: drop it when leaving, re-add it (after a
  // forced reflow, so they restart) on every entry.
  useLayoutEffect(() => {
    const slide = ref.current?.firstElementChild as HTMLElement | null;
    if (!slide) return;
    slide.classList.remove("on");
    if (!active) return;
    void slide.offsetWidth;
    slide.classList.add("on");
  }, [active]);

  useGlyphFields(ref, GF_SEED.slide, active);

  // The first takeaway's isometric modules are a live canvas, drawn only while on screen.
  useEffect(() => {
    const canvas = ref.current?.querySelector<HTMLCanvasElement>("canvas[data-live]");
    if (!active || !canvas) return;
    let frame = 0;
    let start: number | null = null;
    const tick = (ts: number) => {
      start ??= ts;
      drawMods(canvas, (ts - start) / 1000);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  // Y opens the design system, as in the standalone deck (D works too). One listener for the deck.
  useEffect(() => {
    if (index !== 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.key.toLowerCase() !== "y") return;
      toggleDesign();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, toggleDesign]);

  return <div ref={ref} className="rbs absolute inset-0" dangerouslySetInnerHTML={{ __html: HTML[index] }} />;
}

// Hookless wrapper, so the engine can read the title and note without rendering.
function StackSlide({ index }: { index: number }) {
  return (
    <Slide layout="canvas" title={TITLES[index]}>
      <SpeakerNote>
        <p>{NOTES[index]}</p>
      </SpeakerNote>
      <SlideBody index={index} />
    </Slide>
  );
}

/** The deck's own design sheet: templates jump to their slide, motion cards replay. */
function StackDesignSystem() {
  const ref = useRef<HTMLDivElement>(null);
  const { goTo, toggleDesign } = useDeck();
  useGlyphFields(ref, GF_SEED.design, true);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const replay = (m: Element) => {
      m.classList.remove("on");
      void (m as HTMLElement).offsetWidth;
      m.classList.add("on");
    };
    const id = window.setInterval(() => root.querySelectorAll(".mdemo").forEach(replay), 2600);
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      const go = target.closest<HTMLElement>("[data-go]");
      if (go) {
        goTo(Number(go.dataset.go));
        toggleDesign();
        return;
      }
      const demo = target.closest(".mdemo");
      if (demo) replay(demo);
    };
    root.addEventListener("click", onClick);
    return () => {
      window.clearInterval(id);
      root.removeEventListener("click", onClick);
    };
  }, [goTo, toggleDesign]);
  return <div ref={ref} className="rbs rbs-ds" dangerouslySetInnerHTML={{ __html: DS_HTML }} />;
}
const DS_HTML: string = designSystemHTML();

export function App() {
  return (
    <Deck
      title="What if we rebuilt the software stack?"
      theme={talkTheme}
      canvas={{ width: 1920, height: 1080 }}
      transition="cut"
      chrome={false}
      designSystem={<StackDesignSystem />}
    >
      {TITLES.map((_, i) => (
        <StackSlide key={i} index={i} />
      ))}
    </Deck>
  );
}
