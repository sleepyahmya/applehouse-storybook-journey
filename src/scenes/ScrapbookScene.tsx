import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, Flower2, Heart, Leaf, X, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { galleryPhotos } from "@/data/galleryPhotos";

export default function ScrapbookScene({ onBack }: { onBack: () => void }) {
  const [page, setPage] = useState(0);
  const [enlarged, setEnlarged] = useState(false);
  const photo = galleryPhotos[page];

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (enlarged || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowRight") setPage((p) => Math.min(galleryPhotos.length - 1, p + 1));
      if (event.key === "ArrowLeft") setPage((p) => Math.max(0, p - 1));
      if (event.key === "Escape") onBack();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enlarged, onBack]);

  if (!photo) return null;

  return (
    <main className="scrapbook-scene scene-enter">
      <header className="scrapbook-heading">
        <Button variant="ghost" className="scrapbook-back" onClick={onBack}><ArrowLeft aria-hidden="true" /> Back to the room</Button>
        <p className="scrapbook-eyebrow">Seiya’s keepsakes</p>
        <h1 className="title-banner">My little scrapbook</h1>
        <p className="scrapbook-subtitle">A few moments, pressed between the pages.</p>
      </header>

      <div className="scrapbook-book">
        <div key={photo.id} className="scrapbook-spread">
          <section className="scrapbook-leaf scrapbook-photo-leaf" aria-label={photo.chapter}>
            <p className="scrapbook-chapter">{photo.chapter} <Leaf size={20} aria-hidden="true" /></p>
            <Dialog.Root open={enlarged} onOpenChange={setEnlarged}>
              <Dialog.Trigger asChild>
                <Button variant="ghost" className="scrapbook-photo" aria-label={`Enlarge ${photo.title}`} title="View picture">
                  <span className="scrapbook-tape" aria-hidden="true" />
                  <img src={photo.src} alt={photo.alt} width={1024} height={1024} />
                  <span className="scrapbook-photo-caption">{photo.title}</span>
                  <ZoomIn className="scrapbook-zoom" aria-hidden="true" />
                </Button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="scrapbook-lightbox-overlay" />
                <Dialog.Content className="scrapbook-lightbox" aria-describedby={undefined}>
                  <Dialog.Title className="sr-only">{photo.title}</Dialog.Title>
                  <img src={photo.src} alt={photo.alt} width={1024} height={1024} />
                  <p>{photo.title}</p>
                  <Dialog.Close asChild><Button size="icon" className="scrapbook-close" aria-label="Close picture"><X /></Button></Dialog.Close>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
            <p className="scrapbook-placeholder">Illustrated placeholder · {String(page + 1).padStart(2, "0")}</p>
          </section>

          <section className="scrapbook-leaf scrapbook-journal-leaf" aria-label="Memory notes">
            <div className="scrapbook-flower" aria-hidden="true"><Flower2 /><Leaf /></div>
            <p className="scrapbook-eyebrow">A page from my world</p>
            <h2>{photo.title}</h2>
            <div className="scrapbook-journal"><p>{photo.caption}</p><p>{photo.note}</p></div>
            <div className="scrapbook-stamp"><Heart size={21} aria-hidden="true" /><span>{photo.stamp}</span></div>
            <p className="scrapbook-signature">with love, Seiya</p>
            <span className="scrapbook-page-number" aria-hidden="true">— {page + 1} —</span>
          </section>
        </div>
      </div>

      <nav className="scrapbook-controls" aria-label="Scrapbook pages">
        <Button variant="ghost" size="icon" className="scrapbook-arrow" disabled={page === 0} onClick={() => setPage((p) => p - 1)} aria-label="Previous page" title="Previous page"><ArrowLeft /></Button>
        <p aria-live="polite" aria-atomic="true">Page {page + 1} of {galleryPhotos.length}</p>
        <Button variant="ghost" size="icon" className="scrapbook-arrow" disabled={page === galleryPhotos.length - 1} onClick={() => setPage((p) => p + 1)} aria-label="Next page" title="Next page"><ArrowRight /></Button>
      </nav>
    </main>
  );
}