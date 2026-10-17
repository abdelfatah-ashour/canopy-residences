import { drawings, streetLevelUnits } from '../content';

export function StreetLevelSection() {
  const elevation = drawings.find(d => d.src.includes('street-elevation')) ?? drawings[0];
  return (
    <section id='street-level' className='street-level section' aria-labelledby='street-level-title'>
      <figure className='street-level__figure'>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={elevation.src} alt={elevation.alt} width={1200} height={800} />
      </figure>
      <div className='street-level__text'>
        <h2 id='street-level-title' className='section-title'>
          The ground floor belongs to the quay.
        </h2>
        <p className='prose'>
          Behind the arches are workshops, not lobbies: a bakery, a bicycle
          mechanic and a ceramics studio are pencilled in, with doors that
          fold right back in good weather.
        </p>
        <dl className='facts facts--rows'>
          {streetLevelUnits.map(unit => (
            <div key={unit.name}>
              <dt>{unit.name}</dt>
              <dd>{unit.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
