import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { talkBySlug } from "./talks/registry";

export function TalkPage() {
  const { slug = "" } = useParams();
  const talk = talkBySlug(slug);

  const href = talk?.href;
  // Plain-HTML decks live outside the React app; /t/<slug> forwards there.
  useEffect(() => {
    if (href) window.location.replace(href + window.location.hash);
  }, [href]);

  if (!talk) {
    return <Navigate to="/" replace />;
  }
  if (!talk.component) return null;

  const Deck = talk.component;

  return (
    <div className="relative h-screen w-screen">
      <Link
        to="/"
        className="absolute left-3 top-3 z-50 px-2 py-1 text-xs text-muted no-underline opacity-40 transition hover:bg-surface hover:text-fg hover:opacity-100"
      >
        All talks
      </Link>
      <Deck />
    </div>
  );
}
