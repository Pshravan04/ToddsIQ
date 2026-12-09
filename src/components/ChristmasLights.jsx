import React from 'react';

const BULBS = [
  { color: '#FF4D4D', glow: 'rgba(255, 77, 77, 0.75)', odd: true },
  { color: '#FFD166', glow: 'rgba(255, 209, 102, 0.8)', odd: false },
  { color: '#2ECC71', glow: 'rgba(46, 204, 113, 0.75)', odd: true },
  { color: '#4CC9F0', glow: 'rgba(76, 201, 240, 0.75)', odd: false },
  { color: '#FF4D4D', glow: 'rgba(255, 77, 77, 0.75)', odd: true },
  { color: '#FFD166', glow: 'rgba(255, 209, 102, 0.8)', odd: false },
  { color: '#2ECC71', glow: 'rgba(46, 204, 113, 0.75)', odd: true },
  { color: '#4CC9F0', glow: 'rgba(76, 201, 240, 0.75)', odd: false },
  { color: '#FF4D4D', glow: 'rgba(255, 77, 77, 0.75)', odd: true },
  { color: '#FFD166', glow: 'rgba(255, 209, 102, 0.8)', odd: false },
  { color: '#2ECC71', glow: 'rgba(46, 204, 113, 0.75)', odd: true },
  { color: '#4CC9F0', glow: 'rgba(76, 201, 240, 0.75)', odd: false },
  { color: '#FF4D4D', glow: 'rgba(255, 77, 77, 0.75)', odd: true },
  { color: '#FFD166', glow: 'rgba(255, 209, 102, 0.8)', odd: false },
  { color: '#2ECC71', glow: 'rgba(46, 204, 113, 0.75)', odd: true },
  { color: '#4CC9F0', glow: 'rgba(76, 201, 240, 0.75)', odd: false },
  { color: '#FF4D4D', glow: 'rgba(255, 77, 77, 0.75)', odd: true },
  { color: '#FFD166', glow: 'rgba(255, 209, 102, 0.8)', odd: false },
  { color: '#2ECC71', glow: 'rgba(46, 204, 113, 0.75)', odd: true },
  { color: '#4CC9F0', glow: 'rgba(76, 201, 240, 0.75)', odd: false },
];

export default function ChristmasLights() {
  return (
    <div
      aria-hidden="true"
      className="christmas-lights-strip pointer-events-none relative w-full h-7 overflow-hidden select-none z-[120]"
    >
      {/* Draped evergreen wire */}
      <svg
        className="w-full h-4 block"
        viewBox="0 0 1200 20"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0,2 Q30,16 60,2 T120,2 T180,2 T240,2 T300,2 T360,2 T420,2 T480,2 T540,2 T600,2 T660,2 T720,2 T780,2 T840,2 T900,2 T960,2 T1020,2 T1080,2 T1140,2 T1200,2"
          stroke="#1B5E3A"
          strokeWidth="2.5"
        />
      </svg>

      {/* Glowing bulbs */}
      <div className="absolute top-[5px] inset-x-0 flex items-start justify-around px-2">
        {BULBS.map((bulb, i) => (
          <div
            key={i}
            className={`flex flex-col items-center ${i >= 10 ? 'hidden sm:flex' : 'flex'}`}
          >
            {/* Socket */}
            <span className="w-2 h-1.5 bg-[#1E2A38] rounded-t-sm block" />
            {/* Bulb */}
            <span
              className={`w-2.5 h-3.5 rounded-full block ${
                bulb.odd ? 'christmas-bulb-odd' : 'christmas-bulb-even'
              }`}
              style={{
                backgroundColor: bulb.color,
                boxShadow: `0 0 8px 2px ${bulb.glow}`,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
