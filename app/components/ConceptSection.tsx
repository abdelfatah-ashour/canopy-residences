'use client';
import { useEffect, useRef, useState } from 'react';
import { drawings } from '../content';
import { DrawingsDialog } from './DrawingsDialog';

export function ConceptSection() {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const [lead] = drawings;

  const wasOpen = useRef(false);

  // Return focus to the opener once the dialog has left the DOM
  useEffect(() => {
    if (galleryOpen) {
      wasOpen.current = true;
    } else if (wasOpen.current) {
      wasOpen.current = false;
      opener.current?.focus();
    }
  }, [galleryOpen]);

  const closeGallery = () => setGalleryOpen(false);

  return (
    <section id='concept' className='concept section' aria-labelledby='concept-title'>
      <div className='concept__text'>
        <h2 id='concept-title' className='section-title'>
          Each floor steps back, so every roof becomes someone’s garden.
        </h2>
        <div className='prose'>
          <p>
            The building climbs away from the quay in five terraces. Because
            each storey is set back from the one below, every home opens onto
            planted outdoor space — no balconies bolted to a flat facade.
          </p>
          <p>
            Above it all runs the canopy: a single timber roof on slender
            posts. Its slats are angled to block the high summer sun and let
            the low winter light deep into the rooms.
          </p>
        </div>
        <button
          ref={opener}
          type='button'
          className='button button--secondary'
          onClick={() => setGalleryOpen(true)}
        >
          View the drawings
        </button>
      </div>
      <figure className='concept__figure'>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={lead.src} alt={lead.alt} width={1200} height={800} />
        <figcaption>{lead.title}</figcaption>
      </figure>
      {galleryOpen && <DrawingsDialog drawings={drawings} onClose={closeGallery} />}
    </section>
  );
}
