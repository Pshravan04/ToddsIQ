import React from 'react';

export function CandyStripeBar({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`christmas-candy-stripe w-full h-1.5 shrink-0 ${className}`}
    />
  );
}

export function HollyCorner({ position = 'top-right', className = '' }) {
  const posClass =
    position === 'top-left'
      ? 'top-2 left-2'
      : position === 'bottom-left'
      ? 'bottom-2 left-2 -scale-y-100'
      : position === 'bottom-right'
      ? 'bottom-2 right-2 -scale-x-100 -scale-y-100'
      : 'top-2 right-2 scale-x-[-1]';

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute ${posClass} w-6 h-6 sm:w-8 sm:h-8 opacity-90 z-20 ${className}`}
      viewBox="0 0 48 48"
      fill="none"
    >
      <path d="M8 22C14 14 22 14 24 22C18 26 12 26 8 22Z" fill="#1B5E3A" stroke="#1E2A38" strokeWidth="1.75" />
      <path d="M22 8C30 14 30 22 22 24C18 18 18 12 22 8Z" fill="#2ECC71" stroke="#1E2A38" strokeWidth="1.75" />
      <circle cx="22" cy="22" r="3.5" fill="#D62839" stroke="#1E2A38" strokeWidth="1.5" />
      <circle cx="27" cy="25" r="3" fill="#D62839" stroke="#1E2A38" strokeWidth="1.5" />
      <circle cx="19" cy="27" r="3" fill="#D62839" stroke="#1E2A38" strokeWidth="1.5" />
    </svg>
  );
}
