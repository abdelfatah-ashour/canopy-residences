import { site, siteSections } from '../content';
import { LogoMark } from './LogoMark';

export function SiteFooter({ inert }: { inert?: boolean }) {
  return (
    <footer className='site-footer' inert={inert}>
      <div className='site-footer__top'>
        <p className='site-footer__wordmark'>
          <LogoMark className='site-footer__logo' />
          {site.name}
        </p>
        <nav aria-label='Footer'>
          <ul className='site-footer__links'>
            {siteSections.map(section => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.label}</a>
              </li>
            ))}
            <li>
              <a href='#top'>Back to top</a>
            </li>
          </ul>
        </nav>
      </div>
      <div className='site-footer__bottom'>
        <p>
          {site.name} is a fictional concept development. The building, the
          homes, {site.district} and {site.city} are invented for this demo
          site, and the visit form sends nothing.
        </p>
        <p>Illustrations and plans are drawn in code for this site.</p>
      </div>
    </footer>
  );
}
