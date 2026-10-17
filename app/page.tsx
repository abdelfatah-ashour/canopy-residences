'use client';
import { useRef, useState } from 'react';
import { ConceptSection } from './components/ConceptSection';
import { Hero } from './components/Hero';
import { HomesSection } from './components/HomesSection';
import { NeighbourhoodSection } from './components/NeighbourhoodSection';
import { SharedSpacesSection } from './components/SharedSpacesSection';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { StreetLevelSection } from './components/StreetLevelSection';
import { VisitSection } from './components/VisitSection';
import { usePageMotion } from './hooks/usePageMotion';

export default function CanopyResidencesPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pageRoot = useRef<HTMLDivElement>(null);
  usePageMotion(pageRoot);

  return (
    <div id='top' ref={pageRoot} className='page'>
      <a className='skip-link' href='#content'>
        Skip to content
      </a>
      <SiteHeader menuOpen={menuOpen} onMenuOpenChange={setMenuOpen} />
      <main id='content' tabIndex={-1} inert={menuOpen}>
        <Hero />
        <ConceptSection />
        <HomesSection />
        <StreetLevelSection />
        <NeighbourhoodSection />
        <SharedSpacesSection />
        <VisitSection />
      </main>
      <SiteFooter inert={menuOpen} />
    </div>
  );
}
