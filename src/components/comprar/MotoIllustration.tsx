/**
 * Ilustración original de moto (line art), sin depender de fotos de terceros.
 * Usa currentColor para heredar el color de marca/club vía className.
 */
export function MotoIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 140"
      className={className}
      fill="none"
      role="img"
      aria-label="Ilustración de una moto 110cc"
    >
      <circle cx="56" cy="100" r="28" stroke="currentColor" strokeWidth="6" />
      <circle cx="184" cy="100" r="28" stroke="currentColor" strokeWidth="6" />
      <circle cx="56" cy="100" r="5" fill="currentColor" />
      <circle cx="184" cy="100" r="5" fill="currentColor" />

      <path
        d="M56,100 C50,70 74,52 100,52 L140,52 C150,52 156,46 160,38"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M160,38 L160,52 C160,66 172,74 184,100"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M144,34 L176,34" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <path d="M160,34 L160,42" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <path d="M100,96 L64,104" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />

      <rect x="92" y="44" width="36" height="10" rx="5" fill="currentColor" opacity="0.9" />
      <rect
        x="100"
        y="76"
        width="40"
        height="26"
        rx="6"
        fill="currentColor"
        fillOpacity="0.15"
        stroke="currentColor"
        strokeWidth="4"
      />
      <circle cx="176" cy="52" r="6" fill="currentColor" />
    </svg>
  );
}
