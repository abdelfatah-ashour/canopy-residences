'use client';
import { useEffect, useRef } from 'react';
import { site, siteSections } from '../content';

type SiteMenuProps = { id: string; onNavigate: () => void };

export function SiteMenu({ id, onNavigate }: SiteMenuProps) {
  const firstLink = useRef<HTMLAnchorElement>(null);
  useEffect(() => firstLink.current?.focus(), []);

  return (
    <nav id={id} className='site-menu' aria-label='Site menu' data-lenis-prevent>
      <ul className='site-menu__list'>
        {siteSections.map((section, index) => (
          <li key={section.id}>
            <a
              ref={index === 0 ? firstLink : undefined}
              href={`#${section.id}`}
              onClick={onNavigate}
            >
              <span className='site-menu__label'>{section.label}</span>
              <span className='site-menu__summary'>{section.summary}</span>
            </a>
          </li>
        ))}
      </ul>
      <aside className='site-menu__aside'>
        <p className='site-menu__address'>
          {site.address}
          <br />
          {site.city}
        </p>
        <p className='site-menu__note'>
          A fictional concept development. Every home, place and name here is
          invented.
        </p>
      </aside>
    </nav>
  );
}
