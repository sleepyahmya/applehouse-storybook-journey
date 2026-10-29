import { useEffect, type ReactNode } from "react";

// A parchment note that pops up over the scene. Press Escape or the button to close.
export default function StoryNote({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="note-backdrop" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} className="story-note" onClick={(e) => e.stopPropagation()}>
        <h2 className="title-banner text-3xl md:text-4xl">{title}</h2>
        <div className="mt-4 text-lg md:text-xl">{children}</div>
        <button autoFocus className="storybook-button mt-6 text-lg" onClick={onClose}>
          Back to the room
        </button>
      </div>
    </div>
  );
}
