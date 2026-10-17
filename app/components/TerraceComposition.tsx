/**
 * Hero illustration: five terraced floors stepping down to the quay,
 * each roof edge planted, all sheltered by one slatted canopy.
 * Elements tagged with data-animate are choreographed by usePageMotion.
 */

const FLOOR_HEIGHT = 76;
const GROUND_Y = 540;

type Floor = { x: number; width: number; y: number };

const floors: Floor[] = [0, 1, 2, 3, 4].map(level => ({
  x: 60,
  width: 600 - level * 60,
  y: GROUND_Y - FLOOR_HEIGHT * (level + 1),
}));

const CANOPY_Y = 104;
const slatXs = Array.from({ length: 30 }, (_, i) => 38 + i * 22);

/** Deterministic "lit" pattern so server and client render identically */
const isLit = (floor: number, index: number) => (floor * 3 + index * 5) % 4 !== 0;

function Windows({ floor, level }: { floor: Floor; level: number }) {
  const count = Math.floor((floor.width - 40) / 72);
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const x = floor.x + 28 + i * 72;
        const y = floor.y + 16;
        return (
          <g key={i}>
            <rect className='tc-opening' x={x} y={y} width={36} height={48} rx={2} />
            <rect
              className='tc-light'
              data-animate='light'
              x={x + 4}
              y={y + 4}
              width={28}
              height={40}
              opacity={isLit(level, i) ? 0.9 : 0.3}
            />
            <rect className='tc-sill' x={x - 4} y={y + 48} width={44} height={4} />
          </g>
        );
      })}
    </>
  );
}

function Arcade({ floor }: { floor: Floor }) {
  return (
    <>
      {Array.from({ length: 6 }, (_, i) => {
        const x = floor.x + 26 + i * 96;
        return (
          <g key={i}>
            <path
              className='tc-opening'
              d={`M${x} ${GROUND_Y}V${GROUND_Y - 30}a28 28 0 0 1 56 0V${GROUND_Y}Z`}
            />
            <rect
              className='tc-light'
              data-animate='light'
              x={x + 6}
              y={GROUND_Y - 30}
              width={44}
              height={30}
              opacity={i % 3 === 1 ? 0.35 : 0.85}
            />
          </g>
        );
      })}
    </>
  );
}

function Planter({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle className='tc-shrub' cx={x + 10} cy={y - 16} r={9} />
      <circle className='tc-shrub tc-shrub--light' cx={x + 24} cy={y - 20} r={11} />
      <circle className='tc-shrub' cx={x + 36} cy={y - 14} r={7} />
      <rect className='tc-planter' x={x} y={y - 12} width={44} height={12} rx={2} />
    </g>
  );
}

export function TerraceComposition() {
  const outline = [
    'M60 160',
    ...floors
      .slice()
      .reverse()
      .flatMap(f => [`H${f.x + f.width}`, `V${f.y + FLOOR_HEIGHT}`]),
    `H60Z`,
  ].join('');

  return (
    <svg
      className='terrace-composition'
      viewBox='0 0 720 600'
      role='img'
      aria-labelledby='terrace-composition-title'
      preserveAspectRatio='xMidYMax meet'
    >
      <title id='terrace-composition-title'>
        Illustration: a five-storey terraced building beneath a slatted canopy,
        with planted terraces stepping down to the quay.
      </title>
      <defs>
        <pattern
          id='terrace-composition-shade'
          width='24'
          height='24'
          patternUnits='userSpaceOnUse'
          patternTransform='rotate(24)'
        >
          <rect width='10' height='24' className='tc-shade-stripe' />
        </pattern>
      </defs>

      <circle className='tc-sun' cx='604' cy='64' r='44' />
      <path className='tc-contour' d='M0 470C120 440 210 452 300 430S520 380 720 400' />
      <path className='tc-contour' d='M0 500C140 480 260 490 380 470S600 440 720 452' />

      <g className='tc-paving'>
        <rect x='0' y={GROUND_Y} width='720' height='60' />
        {Array.from({ length: 18 }, (_, i) => (
          <rect key={i} className='tc-paving-joint' x={i * 42 + 8} y={GROUND_Y + 22} width='22' height='2' />
        ))}
      </g>

      {floors.map((floor, level) => (
        <g key={level} data-animate='floor'>
          <rect
            className={level % 2 ? 'tc-floor tc-floor--alt' : 'tc-floor'}
            x={floor.x}
            y={floor.y}
            width={floor.width}
            height={FLOOR_HEIGHT}
          />
          <rect className='tc-slab' x={floor.x} y={floor.y} width={floor.width} height={5} />
          {level === 0 ? <Arcade floor={floor} /> : <Windows floor={floor} level={level} />}
          {level < floors.length - 1 ? (
            <Planter x={floors[level + 1].x + floors[level + 1].width + 4} y={floor.y} />
          ) : (
            <>
              <Planter x={floor.x + 40} y={floor.y} />
              <Planter x={floor.x + 170} y={floor.y} />
            </>
          )}
        </g>
      ))}

      <g data-animate='canopy'>
        <path className='tc-shade' d={outline} fill='url(#terrace-composition-shade)' />
      </g>

      {floors.map((floor, level) => (
        <rect
          key={level}
          className='tc-post'
          data-animate='post'
          x={floor.x + floor.width - 9}
          y={CANOPY_Y + 10}
          width={4}
          height={floor.y - CANOPY_Y - 10}
        />
      ))}
      <rect
        className='tc-post'
        data-animate='post'
        x='34'
        y={CANOPY_Y + 10}
        width='4'
        height={GROUND_Y - CANOPY_Y - 10}
      />

      <rect
        className='tc-canopy'
        data-animate='canopy'
        x='24'
        y={CANOPY_Y}
        width='672'
        height='10'
        rx='2'
      />
      {slatXs.map(x => (
        <rect
          key={x}
          className='tc-slat'
          data-animate='slat'
          x={x}
          y={CANOPY_Y + 10}
          width='6'
          height='26'
        />
      ))}

      <rect className='tc-ground' data-animate='ground' x='0' y={GROUND_Y} width='720' height='3' />
    </svg>
  );
}
