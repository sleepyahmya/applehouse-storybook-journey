import { Github, Instagram, Facebook, Link2, Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import garden from "@/assets/fruit-garden.jpg";
import { socials, safeExternalUrl } from "@/data/chapters";

const icons = [Github, Facebook, Instagram, Link2];
export default function SocialGardenScene({ onBack, onEntrance }: { onBack: () => void; onEntrance: () => void }) {
  return <main className="social-chapter illustrated-chapter scene-enter"><header className="chapter-header"><Button variant="ghost" className="chapter-back" onClick={onBack}><Home /> Back inside</Button><p className="chapter-eyebrow">Beyond the little door</p><h1>Find me along the path</h1><p className="chapter-subtitle">Other corners of my world</p></header><div className="social-stage"><img className="chapter-art" src={garden} alt="A garden path leading to the apple cottage" width={1536} height={1024} /><div className="social-signpost">{socials.map((social, i) => { const Icon = icons[i] ?? Link2; const url = safeExternalUrl(social.url); return url ? <Button asChild key={social.name} variant="ghost" className="social-sign"><a href={url} target="_blank" rel="noopener noreferrer"><Icon /><span>{social.name}</span><span aria-hidden="true">↗</span></a></Button> : <Button key={social.name} variant="ghost" className="social-sign" disabled><Icon /><span>{social.name}<small>Link to add</small></span></Button>; })}</div></div><Button variant="ghost" className="garden-entrance" onClick={onEntrance}><ArrowLeft /> Return to the cottage entrance</Button></main>;
}