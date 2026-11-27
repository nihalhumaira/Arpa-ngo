import React from 'react';

interface ArpaLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const ArpaLogo: React.FC<ArpaLogoProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const textColor = variant === 'light' ? 'text-[#FAFAF7]' : 'text-[#202923]';
  const primaryArc = variant === 'light' ? '#E9EEE8' : '#244B3C';
  const secondaryArc = variant === 'light' ? '#FAFAF7' : '#202923';
  const accentDot = variant === 'light' ? '#82998A' : '#82998A';

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M6 24C6 14.0589 14.0589 6 24 6C24 15.9411 15.9411 24 6 24Z"
          fill={primaryArc}
          fillOpacity={variant === 'light' ? 0.92 : 0.95}
        />
        <path
          d="M11 26C11 18.8203 16.8203 13 24 13C24 20.1797 18.1797 26 11 26Z"
          stroke={secondaryArc}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="22.5" cy="9.5" r="2" fill={accentDot} />
      </svg>
      <span
        className={`font-display text-lg font-semibold tracking-[-0.02em] ${textColor}`}
      >
        ARPA
      </span>
    </span>
  );
};
