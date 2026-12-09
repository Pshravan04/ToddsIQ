import React from 'react';

const SNOWFLAKES = [
  { left: '4%', size: 12, duration: '11s', delay: '0s', opacity: 0.55 },
  { left: '12%', size: 16, duration: '14s', delay: '2s', opacity: 0.45 },
  { left: '21%', size: 10, duration: '10s', delay: '4s', opacity: 0.5 },
  { left: '30%', size: 14, duration: '15s', delay: '1s', opacity: 0.4 },
  { left: '41%', size: 11, duration: '12s', delay: '3.5s', opacity: 0.55 },
  { left: '52%', size: 15, duration: '13s', delay: '0.5s', opacity: 0.45 },
  { left: '63%', size: 10, duration: '11s', delay: '5s', opacity: 0.5 },
  { left: '72%', size: 16, duration: '16s', delay: '2.5s', opacity: 0.4 },
  { left: '83%', size: 12, duration: '12s', delay: '1.5s', opacity: 0.55 },
  { left: '92%', size: 14, duration: '14s', delay: '4.5s', opacity: 0.45 },
];

export default function ChristmasSnowfall() {
  return (
    <div
      aria-hidden="true"
      className="christmas-snowfall pointer-events-none fixed inset-0 z-[1500] overflow-hidden"
    >
      {SNOWFLAKES.map((flake, idx) => (
        <span
          key={idx}
          className="christmas-snowflake select-none"
          style={{
            left: flake.left,
            fontSize: `${flake.size}px`,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            opacity: flake.opacity,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
