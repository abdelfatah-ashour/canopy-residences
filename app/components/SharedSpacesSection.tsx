import { sharedSpaces } from '../content';

export function SharedSpacesSection() {
  return (
    <section
      id='shared-spaces'
      className='shared-spaces section surface-dark'
      aria-labelledby='shared-spaces-title'
    >
      <h2 id='shared-spaces-title' className='section-title'>
        What residents share
      </h2>
      <p className='shared-spaces__lede'>
        Smaller private rooms, larger common ones. Every resident has a key to
        all four, and none of them need booking except the orchard tables.
      </p>
      <dl className='shared-spaces__list'>
        {sharedSpaces.map(space => (
          <div key={space.name} className='shared-spaces__item'>
            <dt>{space.name}</dt>
            <dd>{space.description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
