'use client';
import { useEffect, useRef, useState } from 'react';
import type { Drawing } from '../content';

type DrawingsDialogProps = {
  drawings: Drawing[];
  initialIndex?: number;
  onClose: () => void;
};

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Modal gallery built on the native <dialog>: top layer, inert background,
 * focus containment and Escape handling come from the platform.
 */
export function DrawingsDialog({ drawings, initialIndex = 0, onClose }: DrawingsDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(initialIndex);
  const total = drawings.length;
  const current = drawings[index];

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    return () => {
      if (element.open) element.close();
    };
  }, []);

  const step = (delta: number) => setIndex(i => (i + delta + total) % total);

  return (
    <dialog
      ref={dialog}
      className='drawings-dialog'
      aria-modal='true'
      aria-labelledby='drawings-dialog-title'
      data-lenis-prevent
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={event => {
        if (event.key === 'ArrowRight') step(1);
        if (event.key === 'ArrowLeft') step(-1);
      }}
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className='drawings-dialog__frame'>
        <header className='drawings-dialog__header'>
          <h2 id='drawings-dialog-title'>Drawings</h2>
          <button type='button' className='button button--quiet' onClick={onClose}>
            Close
          </button>
        </header>
        <figure className='drawings-dialog__figure'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={current.src} src={current.src} alt={current.alt} width={1200} height={800} />
          <figcaption>{current.title}</figcaption>
        </figure>
        <div className='drawings-dialog__controls'>
          <button
            type='button'
            className='icon-button'
            aria-label='Previous drawing'
            onClick={() => step(-1)}
          >
            <svg viewBox='0 0 24 24' aria-hidden='true'><path d='M15 5l-7 7 7 7' /></svg>
          </button>
          <p className='drawings-dialog__counter' aria-live='polite'>
            {pad(index + 1)} / {pad(total)}
          </p>
          <button
            type='button'
            className='icon-button'
            aria-label='Next drawing'
            onClick={() => step(1)}
          >
            <svg viewBox='0 0 24 24' aria-hidden='true'><path d='M9 5l7 7-7 7' /></svg>
          </button>
        </div>
      </div>
    </dialog>
  );
}
