import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ChapterHeader({ title, subtitle, onBack }: { title: string; subtitle: string; onBack: () => void }) {
  return <header className="chapter-header"><Button variant="ghost" className="chapter-back" onClick={onBack}><ArrowLeft /> Back to the room</Button><p className="chapter-eyebrow">Seiya’s Apple Cottage</p><h1>{title}</h1><p className="chapter-subtitle">{subtitle}</p></header>;
}