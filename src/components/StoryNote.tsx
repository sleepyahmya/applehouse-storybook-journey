import type { ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/button";

// A parchment note that pops up over the scene. Press Escape or the button to close.
export default function StoryNote({ title, onClose, children, closeLabel = "Close note" }: { title: string; onClose: () => void; children: ReactNode; closeLabel?: string }) {
  return <Dialog.Root open onOpenChange={(open) => { if (!open) onClose(); }}><Dialog.Portal><Dialog.Overlay className="note-backdrop" /><Dialog.Content aria-describedby={undefined} className="story-note accessible-note"><Dialog.Title className="title-banner text-3xl md:text-4xl">{title}</Dialog.Title><div className="mt-4 text-lg md:text-xl">{children}</div><Dialog.Close asChild><Button className="storybook-button mt-6 text-lg">{closeLabel}</Button></Dialog.Close></Dialog.Content></Dialog.Portal></Dialog.Root>;
}
