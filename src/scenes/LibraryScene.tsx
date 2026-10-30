import { useState } from "react";
import libraryArt from "@/assets/magical-library.jpg";
import ChapterHeader from "@/components/ChapterHeader";
import StoryNote from "@/components/StoryNote";
import { Button } from "@/components/ui/button";
import { library } from "@/data/chapters";

export default function LibraryScene({ onBack }: { onBack: () => void }) {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<(typeof library)[number] | null>(null);
  return <main className="illustrated-chapter library-chapter scene-enter"><ChapterHeader title="The little library" subtitle="Books, manga, and worlds to get lost in" onBack={onBack} /><div className="library-stage"><img className="chapter-art" src={libraryArt} alt="A watercolor library with wooden shelves and a glowing garden window" width={1536} height={1024} /><div className="library-collection"><div className="chapter-tabs" role="group" aria-label="Library categories">{["All", "Books", "Manga", "Anime"].map((cat) => <Button key={cat} variant={cat === category ? "secondary" : "ghost"} aria-pressed={cat === category} onClick={() => setCategory(cat)}>{cat}</Button>)}</div><div className="book-shelf">{library.filter((book) => category === "All" || book.category === category).map((book) => <Button key={book.id} variant="ghost" className={`library-book book-${book.tone}`} onClick={() => setSelected(book)} aria-label={`Open ${book.title}`}><span className="book-emblem" aria-hidden="true">{book.emblem}</span><span className="book-title">{book.title}</span><span className="book-category">{book.category}</span></Button>)}</div><p className="library-sample">Sample collection</p></div></div>{selected && <StoryNote title={selected.title} onClose={() => setSelected(null)} closeLabel="Back to the library"><div className={`book-cover book-${selected.tone}`}><span aria-hidden="true">{selected.emblem}</span><strong>{selected.title}</strong></div><p className="italic mt-4">{selected.author}</p><p className="mt-3">{selected.description}</p><p className="sample-label">Sample collection entry · original illustrated cover</p></StoryNote>}</main>;
}