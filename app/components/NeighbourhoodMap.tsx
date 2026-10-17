import type { Place } from '../content';

type NeighbourhoodMapProps = {
  places: Place[];
  selectedId: string;
  onSelect: (id: string) => void;
};

/** Hand-drawn style map of the fictional district, with selectable pins. */
export function NeighbourhoodMap({ places, selectedId, onSelect }: NeighbourhoodMapProps) {
  return (
    <div className='area-map'>
      <svg className='area-map__drawing' viewBox='0 0 400 300' aria-hidden='true' preserveAspectRatio='none'>
        <rect width='400' height='300' className='am-land' />
        <path className='am-water' d='M0 300V214C60 222 96 250 150 238S250 200 300 214 370 246 400 238V300Z' />
        <path className='am-river' d='M150 238C170 196 190 170 236 150S330 120 400 96' />
        <path className='am-park' d='M18 216C30 196 70 200 92 214S110 250 84 262 26 252 18 216Z' />
        <g className='am-streets'>
          <path d='M0 182H400' />
          <path d='M0 112C120 118 220 96 400 70' />
          <path d='M60 0V300' />
          <path d='M170 0C176 80 168 160 186 240' />
          <path d='M300 0V214' />
        </g>
        <g className='am-blocks'>
          <rect x='74' y='126' width='80' height='44' rx='4' />
          <rect x='196' y='122' width='92' height='46' rx='4' />
          <rect x='74' y='30' width='80' height='70' rx='4' />
          <rect x='196' y='24' width='92' height='70' rx='4' />
          <rect x='314' y='10' width='76' height='52' rx='4' />
          <rect x='314' y='104' width='76' height='68' rx='4' />
        </g>
        <rect className='am-home' x='150' y='188' width='54' height='26' rx='3' />
      </svg>
      <span className='area-map__home-label' aria-hidden='true'>Canopy</span>
      {places.map((place, index) => {
        const selected = place.id === selectedId;
        return (
          <button
            key={place.id}
            type='button'
            className='area-map__pin'
            aria-label={`Show ${place.name} on map`}
            aria-pressed={selected}
            style={{ left: `${place.x}%`, top: `${place.y}%` }}
            onClick={() => onSelect(place.id)}
          >
            <span aria-hidden='true'>{String.fromCharCode(65 + index)}</span>
          </button>
        );
      })}
    </div>
  );
}
