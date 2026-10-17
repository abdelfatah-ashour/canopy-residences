/** Stepped terraces under a single canopy slab. Decorative: pair it with visible text. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox='0 0 32 32'
      aria-hidden='true'
      focusable='false'
    >
      <rect width='32' height='32' rx='7' fill='var(--color-terracotta)' />
      <rect x='5' y='7' width='22' height='2.6' rx='1' fill='var(--color-plaster)' />
      <path
        d='M7 26V14h5v4h5v4h8v4z'
        fill='var(--color-plaster)'
      />
      <path d='M24.5 9.6V22' stroke='var(--color-plaster)' strokeWidth='1.6' />
    </svg>
  );
}
