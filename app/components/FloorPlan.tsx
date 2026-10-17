import type { HomeLayout } from '../content';

/** Illustrative CSS floor plan on a 12 × 8 grid. Not to scale. */
export function FloorPlan({ layout }: { layout: HomeLayout }) {
  return (
    <div
      className='floor-plan'
      role='img'
      aria-label={`Illustrative ${layout.name.toLowerCase()} floor plan: ${layout.rooms
        .map(room => room.label.toLowerCase())
        .join(', ')}`}
    >
      {layout.rooms.map(room => {
        const [colStart, colEnd, rowStart, rowEnd] = room.area;
        return (
          <div
            key={room.label}
            className={`floor-plan__room floor-plan__room--${room.kind}`}
            style={{ gridColumn: `${colStart} / ${colEnd}`, gridRow: `${rowStart} / ${rowEnd}` }}
          >
            <span>{room.label}</span>
          </div>
        );
      })}
      <span className='floor-plan__north' aria-hidden='true'>N</span>
    </div>
  );
}
