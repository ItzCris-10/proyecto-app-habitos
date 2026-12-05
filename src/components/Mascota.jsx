/* Componente reutilizable que renderiza el SVG animado de la mascota Brotito (El logo animado) con tamaño configurable por props. */

export default function Mascota({ size = 96 }) {
  return (
    <svg
      className="mascot"
      width={size}
      height={size}
      viewBox="0 0 120 120"
      aria-hidden="true"
    >
      <path d="M60 40c-4-14-16-20-28-17 2 13 13 21 28 17z" fill="#7be08f" />
      <path d="M60 40c4-16 18-22 30-18-2 14-14 23-30 18z" fill="#2fbf71" />
      <path
        d="M60 38v12"
        stroke="#1f9a58"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M60 46c-27 0-44 17-44 38 0 15 14 24 44 24s44-9 44-24c0-21-17-38-44-38z"
        fill="#47d37f"
      />
      <ellipse cx="46" cy="76" rx="9" ry="10" fill="#fff" />
      <ellipse cx="74" cy="76" rx="9" ry="10" fill="#fff" />
      <circle cx="48" cy="78" r="5" fill="#17352a" />
      <circle cx="76" cy="78" r="5" fill="#17352a" />
      <circle cx="50" cy="76" r="1.8" fill="#fff" />
      <circle cx="78" cy="76" r="1.8" fill="#fff" />
      <ellipse cx="33" cy="92" rx="6" ry="4" fill="#ff8fab" opacity=".7" />
      <ellipse cx="87" cy="92" rx="6" ry="4" fill="#ff8fab" opacity=".7" />
      <path
        d="M50 94q10 9 20 0"
        stroke="#17352a"
        strokeWidth="3.5"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}