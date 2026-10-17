'use client';
import { useEffect, useRef } from 'react';
import { site } from '../content';
import { useScrollLock } from '../hooks/useScrollLock';
import { LogoMark } from './LogoMark';
import { SiteMenu } from './SiteMenu';

const MENU_ID = 'site-menu';

type SiteHeaderProps = {
  menuOpen: boolean;
  onMenuOpenChange: (open: boolean) => void;
};

export function SiteHeader({ menuOpen, onMenuOpenChange }: SiteHeaderProps) {
  const menuButton = useRef<HTMLButtonElement>(null);
  useScrollLock(menuOpen);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      onMenuOpenChange(false);
      menuButton.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, onMenuOpenChange]);

  return (
    <>
      <header className='site-header' data-menu-open={menuOpen}>
        <a className='site-header__brand' href='#top'>
          <LogoMark className='site-header__logo' />
          <span>{site.name}</span>
        </a>
        <div className='site-header__actions'>
          <a className='site-header__visit' href='#visit'>
            Book a visit
          </a>
          <button
            ref={menuButton}
            type='button'
            className='menu-toggle'
            aria-expanded={menuOpen}
            aria-controls={MENU_ID}
            onClick={() => onMenuOpenChange(!menuOpen)}
          >
            <span className='menu-toggle__icon' aria-hidden='true'>
              <i />
              <i />
              <i />
            </span>
            Menu
          </button>
        </div>
      </header>
      {menuOpen && (
        <SiteMenu id={MENU_ID} onNavigate={() => onMenuOpenChange(false)} />
      )}
    </>
  );
}
