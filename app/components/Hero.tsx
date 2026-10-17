import { site } from '../content';
import { TerraceComposition } from './TerraceComposition';

export function Hero() {
  return (
    <section className='hero' aria-labelledby='hero-title'>
      <div className='hero__copy'>
        <h1 id='hero-title' className='hero__title'>
          <span className='hero__line'>
            <span data-animate='headline-line'>Canopy</span>
          </span>
          <span className='hero__line hero__line--step'>
            <span data-animate='headline-line'>Residences</span>
          </span>
        </h1>
        <div className='hero__lede' data-animate='lede'>
          <p>
            Forty-two homes on five terraced floors, each with its own garden
            terrace, sheltered by one long timber canopy on the old ropewalk
            quay.
          </p>
          <div className='hero__actions'>
            <a className='button button--primary' href='#homes'>
              See the homes
            </a>
            <a className='button button--quiet' href='#concept'>
              How the building works
            </a>
          </div>
        </div>
      </div>
      <figure className='hero__figure'>
        <TerraceComposition />
        <figcaption>
          {site.address}, {site.city}
        </figcaption>
      </figure>
    </section>
  );
}
