import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  size?: number;
  className?: string;
}

/**
 * Custom minimal geometric logo for ROHIT.WORLD.
 * Represents an interconnected hexagonal digital world & orbital engineering core.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  compact = false,
  size = 32,
  className = '',
}) => {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer architectural hexagon */}
        <polygon
          points="20,3 34.7,11.5 34.7,28.5 20,37 5.3,28.5 5.3,11.5"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-slate-400/50"
        />
        {/* Tilted orbital ellipse */}
        <ellipse
          cx="20"
          cy="20"
          rx="14"
          ry="5.8"
          transform="rotate(-24 20 20)"
          stroke="var(--accent-cyan)"
          strokeWidth="1.75"
        />
        {/* Connected Meridian arc */}
        <path
          d="M20 7.5C24.5 11.5 24.5 28.5 20 32.5"
          stroke="var(--accent-violet)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Core engineering node */}
        <circle cx="20" cy="20" r="3" fill="var(--accent-cyan)" />
        {/* Orbital satellite node */}
        <circle cx="31.5" cy="14.9" r="1.8" fill="var(--accent-violet)" />
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[13px] sm:text-[15px] font-semibold tracking-[0.12em] sm:tracking-[0.14em] text-[var(--text-primary)] whitespace-nowrap">
            ROHIT<span className="text-[var(--accent-cyan)]">.</span>WORLD
          </span>
          <span className="font-mono-code mt-0.5 text-[8.5px] sm:text-[9px] uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[var(--text-muted)]">
            Portfolio
          </span>
        </span>
      )}
    </span>
  );
};
