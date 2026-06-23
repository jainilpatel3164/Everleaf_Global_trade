import React from 'react';

// Signature motif: a dotted shipping-route arc connecting trade nodes.
// Used sparingly across the app (logo mark, hero, empty states) to tie
// the visual identity back to the idea of cross-border trade routes.
export function RouteMark({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="19" stroke="#D4A24E" strokeWidth="1.5" opacity="0.5" />
      <path
        d="M7 26 C 12 14, 24 12, 33 18"
        stroke="#D4A24E"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="0.5 5"
      />
      <circle cx="7" cy="26" r="2.5" fill="#0F2942" />
      <circle cx="33" cy="18" r="2.5" fill="#D4A24E" />
    </svg>
  );
}

export function RouteHeroArt({ className = '' }) {
  return (
    <svg viewBox="0 0 600 360" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D4A24E" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#D4A24E" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="300" cy="180" r="220" fill="url(#glow)" />
      {/* grid dots evoking a map */}
      {Array.from({ length: 12 }).map((_, row) =>
        Array.from({ length: 18 }).map((_, col) => (
          <circle
            key={`${row}-${col}`}
            cx={20 + col * 32}
            cy={20 + row * 32}
            r="1.4"
            fill="#0F2942"
            opacity="0.08"
          />
        ))
      )}
      {/* trade route arcs */}
      <path d="M70 260 C 160 120, 300 100, 430 150" stroke="#0F2942" strokeWidth="2" strokeDasharray="1 7" strokeLinecap="round" fill="none" opacity="0.5" />
      <path d="M430 150 C 480 170, 510 210, 540 260" stroke="#D4A24E" strokeWidth="2.5" strokeDasharray="1 7" strokeLinecap="round" fill="none" />
      <path d="M70 260 C 130 280, 200 300, 260 290" stroke="#D4A24E" strokeWidth="2.5" strokeDasharray="1 7" strokeLinecap="round" fill="none" />

      <circle cx="70" cy="260" r="6" fill="#0F2942" />
      <circle cx="430" cy="150" r="6" fill="#D4A24E" />
      <circle cx="540" cy="260" r="6" fill="#0F2942" />
      <circle cx="260" cy="290" r="6" fill="#0F2942" />

      <circle cx="70" cy="260" r="12" fill="none" stroke="#0F2942" strokeWidth="1" opacity="0.3" />
      <circle cx="430" cy="150" r="12" fill="none" stroke="#D4A24E" strokeWidth="1" opacity="0.4" />
    </svg>
  );
}
