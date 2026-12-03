import React from 'react';

export const HeroBannerSvg: React.FC<{ className?: string }> = ({ className = 'w-full h-full' }) => {
  return (
    <svg viewBox="0 0 960 360" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="heroSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="65%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#fef9c3" />
        </linearGradient>
        <linearGradient id="heroHillsBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#16a34a" />
        </linearGradient>
        <linearGradient id="heroHillsFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#84cc16" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
        <linearGradient id="heroRiver" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width="960" height="360" fill="url(#heroSky)" />

      {/* Smiling Sun */}
      <g transform="translate(830, 74)">
        <circle cx="0" cy="0" r="56" fill="#fef08a" opacity="0.45" />
        <circle cx="0" cy="0" r="40" fill="#facc15" stroke="#eab308" strokeWidth="4" />
        <circle cx="-12" cy="-6" r="4" fill="#713f12" />
        <circle cx="12" cy="-6" r="4" fill="#713f12" />
        <path d="M -12 8 Q 0 20 12 8" fill="none" stroke="#713f12" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Fluffy Clouds */}
      <g fill="#ffffff" opacity="0.92" className="animate-cloud-slow">
        <circle cx="150" cy="70" r="26" />
        <circle cx="182" cy="62" r="34" />
        <circle cx="216" cy="72" r="24" />
        <rect x="148" y="72" width="70" height="24" rx="12" />
      </g>
      <g fill="#ffffff" opacity="0.88" className="animate-cloud-slow" style={{ animationDelay: '3s' }}>
        <circle cx="520" cy="56" r="24" />
        <circle cx="552" cy="48" r="30" />
        <circle cx="585" cy="58" r="22" />
        <rect x="518" y="56" width="70" height="22" rx="11" />
      </g>

      {/* Far Misty Tea Hills + Himalayas Hint */}
      <path d="M 0 230 Q 140 120 310 200 Q 470 110 660 205 Q 820 130 960 195 L 960 360 L 0 360 Z" fill="url(#heroHillsBack)" />

      {/* Stone Arched Bridge & Tiny Cheerful Red Train */}
      <g transform="translate(360, 186)">
        <rect x="0" y="28" width="260" height="16" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="2.5" />
        <path d="M 20 44 Q 55 18 90 44 L 90 70 L 20 70 Z" fill="#38bdf8" opacity="0.45" />
        <path d="M 110 44 Q 145 18 180 44 L 180 70 L 110 70 Z" fill="#38bdf8" opacity="0.45" />
        {/* Tiny Red Train */}
        <g className="animate-vehicle-cruise">
          <rect x="45" y="4" width="48" height="22" rx="6" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
          <rect x="98" y="8" width="40" height="18" rx="4" fill="#f97316" stroke="#9a3412" strokeWidth="2" />
          <rect x="143" y="8" width="40" height="18" rx="4" fill="#facc15" stroke="#a16207" strokeWidth="2" />
          <rect x="52" y="9" width="12" height="8" rx="2" fill="#e0f2fe" />
          <rect x="70" y="9" width="12" height="8" rx="2" fill="#e0f2fe" />
          <circle cx="58" cy="27" r="4.5" fill="#1e293b" />
          <circle cx="82" cy="27" r="4.5" fill="#1e293b" />
          <circle cx="118" cy="27" r="4.5" fill="#1e293b" />
          <circle cx="163" cy="27" r="4.5" fill="#1e293b" />
          <circle cx="54" cy="-4" r="6" fill="#ffffff" opacity="0.75" />
          <circle cx="44" cy="-12" r="8" fill="#ffffff" opacity="0.55" />
        </g>
      </g>

      {/* Lush Foreground Green Hills */}
      <path d="M 0 250 Q 220 195 450 255 Q 720 210 960 255 L 960 360 L 0 360 Z" fill="url(#heroHillsFront)" />

      {/* Sparkling Blue River / Kerala Backwaters */}
      <path d="M 0 295 Q 240 272 520 302 T 960 288 L 960 360 L 0 360 Z" fill="url(#heroRiver)" />
      <path d="M 70 318 Q 160 310 250 318" fill="none" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
      <path d="M 600 326 Q 710 318 820 328" fill="none" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round" opacity="0.75" />

      {/* Traditional Kettuvallam Houseboat */}
      <g transform="translate(570, 266)" className="animate-float-slow">
        <path d="M 0 38 Q 75 56 155 38 L 138 56 Q 75 66 15 56 Z" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
        <path d="M 28 39 Q 72 -4 118 39 Z" fill="#eab308" stroke="#a16207" strokeWidth="2.5" />
        <path d="M 42 39 Q 74 8 106 39" fill="none" stroke="#92400e" strokeWidth="2" />
        <rect x="64" y="18" width="18" height="14" rx="4" fill="#bae6fd" stroke="#78350f" strokeWidth="2" />
        <circle cx="144" cy="30" r="5" fill="#ef4444" />
      </g>

      {/* Swaying Coconut Palm Trees on Left & Right */}
      <g transform="translate(86, 290)" className="animate-palm">
        <path d="M 0 0 Q -12 -64 -2 -118" fill="none" stroke="#92400e" strokeWidth="13" strokeLinecap="round" />
        <path d="M -2 -118 Q -48 -134 -64 -102 Q -30 -106 -2 -118 Z" fill="#16a34a" />
        <path d="M -2 -118 Q -28 -164 4 -168 Q -4 -138 -2 -118 Z" fill="#22c55e" />
        <path d="M -2 -118 Q 44 -146 62 -112 Q 26 -110 -2 -118 Z" fill="#15803d" />
        <path d="M -2 -118 Q 36 -96 42 -66 Q 14 -88 -2 -118 Z" fill="#22c55e" />
        <circle cx="-6" cy="-110" r="6" fill="#78350f" />
        <circle cx="5" cy="-109" r="6" fill="#92400e" />
      </g>

      <g transform="translate(888, 286)" className="animate-palm" style={{ animationDelay: '1.5s' }}>
        <path d="M 0 0 Q 10 -56 2 -106" fill="none" stroke="#92400e" strokeWidth="11" strokeLinecap="round" />
        <path d="M 2 -106 Q -42 -124 -56 -92 Q -24 -96 2 -106 Z" fill="#22c55e" />
        <path d="M 2 -106 Q 28 -148 56 -114 Q 24 -106 2 -106 Z" fill="#16a34a" />
        <path d="M 2 -106 Q -12 -148 16 -152 Q 8 -124 2 -106 Z" fill="#4ade80" />
        <circle cx="0" cy="-99" r="5" fill="#78350f" />
      </g>

      {/* Colorful Butterflies */}
      <g transform="translate(270, 128)" className="animate-butterfly">
        <ellipse cx="-7" cy="-5" rx="8" ry="6" fill="#f472b6" stroke="#be185d" strokeWidth="1.5" />
        <ellipse cx="7" cy="-5" rx="8" ry="6" fill="#f472b6" stroke="#be185d" strokeWidth="1.5" />
        <ellipse cx="-6" cy="5" rx="6" ry="5" fill="#fbcfe8" stroke="#be185d" strokeWidth="1.5" />
        <ellipse cx="6" cy="5" rx="6" ry="5" fill="#fbcfe8" stroke="#be185d" strokeWidth="1.5" />
        <rect x="-2" y="-7" width="4" height="16" rx="2" fill="#334155" />
      </g>
      <g transform="translate(705, 112)" className="animate-butterfly" style={{ animationDelay: '2.2s' }}>
        <ellipse cx="-6" cy="-4" rx="7" ry="5" fill="#facc15" stroke="#b45309" strokeWidth="1.5" />
        <ellipse cx="6" cy="-4" rx="7" ry="5" fill="#facc15" stroke="#b45309" strokeWidth="1.5" />
        <rect x="-1.5" y="-5" width="3" height="13" rx="1.5" fill="#334155" />
      </g>
    </svg>
  );
};
