'use client';
import { useState } from 'react';
import { places, site } from '../content';
import { NeighbourhoodMap } from './NeighbourhoodMap';

export function NeighbourhoodSection() {
  const [selectedId, setSelectedId] = useState(places[0].id);
  const selected = places.find(p => p.id === selectedId) ?? places[0];

  return (
    <section
      id='neighbourhood'
      className='neighbourhood section'
      aria-labelledby='neighbourhood-title'
    >
      <div className='neighbourhood__intro'>
        <h2 id='neighbourhood-title' className='section-title'>
          Around {site.district}
        </h2>
        <p className='prose'>
          A former rope-making quay on the east bank of {site.city}, now a
          quiet grid of workshops, schools and small parks. Choose a place to
          see how far it is.
        </p>
      </div>
      <div className='neighbourhood__body'>
        <NeighbourhoodMap places={places} selectedId={selectedId} onSelect={setSelectedId} />
        <div className='place-list'>
          <ul>
            {places.map((place, index) => (
              <li key={place.id}>
                <button
                  type='button'
                  className='place-list__item'
                  aria-pressed={place.id === selectedId}
                  onClick={() => setSelectedId(place.id)}
                >
                  <span className='place-list__key' aria-hidden='true'>
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className='place-list__name'>{place.name}</span>
                  <span className='place-list__travel'>{place.travel}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className='place-list__description' aria-live='polite'>
            <h3>{selected.name}</h3>
            <p>{selected.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
