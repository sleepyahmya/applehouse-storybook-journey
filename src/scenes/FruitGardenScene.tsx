import { useState } from "react";
import garden from "@/assets/fruit-garden.jpg";
import ChapterHeader from "@/components/ChapterHeader";
import StoryNote from "@/components/StoryNote";
import { Button } from "@/components/ui/button";
import { fruits } from "@/data/chapters";

export default function FruitGardenScene({ onBack }: { onBack: () => void }) {
  const [selected, setSelected] = useState<(typeof fruits)[number] | null>(null);
  return <main className="illustrated-chapter fruit-chapter scene-enter"><ChapterHeader title="My favorite fruits" subtitle="Little treasures from the orchard" onBack={onBack} /><div className="orchard-stage"><img className="chapter-art" src={garden} alt="A painted orchard with apples, mangoes and strawberry beds" width={1536} height={1024} />{fruits.map((fruit) => <Button key={fruit.id} variant="ghost" className={`fruit-object ${fruit.place}`} onClick={() => setSelected(fruit)}><span className="fruit-symbol" aria-hidden="true">{fruit.symbol}</span><span>{fruit.name}</span></Button>)}<span className="orchard-plaque">Sample favorites</span></div>{selected && <StoryNote title={selected.name} onClose={() => setSelected(null)} closeLabel="Back to the garden"><p className="note-fruit" aria-hidden="true">{selected.symbol}</p><p>{selected.description}</p><p className="sample-label">Sample favorite</p></StoryNote>}</main>;
}