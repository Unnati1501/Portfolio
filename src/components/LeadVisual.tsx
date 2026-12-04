import { profile } from '../data/portfolio';

type Variant = 'hero' | 'about' | 'opening' | 'reel';

/**
 * Centerpiece visual for the series.
 * Renders the user's portrait if `profile.portrait.src` is provided,
 * otherwise renders a studio-lit monogram & neural-architecture crest for Unnati Saxena.
 */
export default function LeadVisual({ variant, className = '' }: { variant: Variant; className?: string }) {
  if (profile.portrait.src) {
    const sizes = variant === 'hero' ? '(max-width: 1024px) 100vw, 54vw' : variant === 'about' ? '(max-width: 1024px) 90vw, 40vw' : '100vw';
    return (
      <img
        src={profile.portrait.src}
        srcSet={profile.portrait.srcSet || undefined}
        sizes={sizes}
        alt={variant === 'reel' ? '' : profile.portrait.alt}
        loading={variant === 'about' ? 'lazy' : undefined}
        className={className}
      />
    );
  }

  const isSmall = variant === 'about';
  return (
    <div
      aria-hidden={variant === 'reel' ? true : undefined}
      className={`relative flex h-full w-full select-none items-center justify-center overflow-hidden ${className}`}
    >
      {/* atmospheric studio glow */}
      <div className="absolute inset-0 bg-[radial-gradient(65%_65%_at_50%_45%,rgba(229,19,43,0.28),rgba(90,20,120,0.14)_50%,transparent_75%)]" />
      <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(244,241,236,0.22)_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* orbital rings & neural crest */}
      <svg viewBox="0 0 440 520" className={`relative z-[1] ${isSmall ? 'h-[82%] w-auto' : 'h-[78%] w-auto max-w-[90%]'}`} aria-hidden>
        <defs>
          <radialGradient id={`crest-glow-${variant}`} cx="50%" cy="46%" r="50%">
            <stop offset="0%" stopColor="#ff3d5a" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#7a0f24" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#07070a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`u-stroke-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f4f1ec" />
            <stop offset="55%" stopColor="#ff3d5a" />
            <stop offset="100%" stopColor="#b98bff" />
          </linearGradient>
        </defs>

        <circle cx="220" cy="245" r="205" fill={`url(#crest-glow-${variant})`} />
        <circle cx="220" cy="245" r="185" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <circle cx="220" cy="245" r="145" fill="none" stroke="rgba(255,61,90,0.24)" strokeWidth="1" strokeDasharray="6 8" />
        <circle cx="220" cy="245" r="105" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

        {/* subtle neural / data nodes */}
        {[
          [90, 145],
          [350, 145],
          [68, 250],
          [372, 250],
          [110, 365],
          [330, 365],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <line x1={cx} y1={cy} x2="220" y2="245" stroke="rgba(255,61,90,0.2)" strokeWidth="1" />
            <circle cx={cx} cy={cy} r="4" fill="#ff3d5a" fillOpacity="0.85" />
            <circle cx={cx} cy={cy} r="9" fill="none" stroke="rgba(255,61,90,0.35)" strokeWidth="1" />
          </g>
        ))}

        {/* studio monogram U */}
        <path
          d="M158 148 V265 C158 310 185 338 220 338 C255 338 282 310 282 265 V148"
          fill="none"
          stroke={`url(#u-stroke-${variant})`}
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M158 148 V265 C158 310 185 338 220 338 C255 338 282 310 282 265 V148"
          fill="none"
          stroke="rgba(244,241,236,0.35)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
