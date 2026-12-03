import React from 'react';
import { ChinnuMood } from '../../types';

interface ChinnuSvgProps {
  mood?: ChinnuMood;
  className?: string;
}

export const ChinnuSvg: React.FC<ChinnuSvgProps> = ({ mood = 'wave', className = 'w-28 h-28' }) => {
  const isBoat = mood === 'boat';
  const isCelebrate = mood === 'celebrate';
  const isThink = mood === 'think';
  const isEncourage = mood === 'encourage';

  return (
    <svg viewBox="0 0 200 210" className={className} aria-label="Chinnu Explorer Mascot">
      <defs>
        <linearGradient id="chinnuShirt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id="chinnuHat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#eab308" />
        </linearGradient>
        <linearGradient id="chinnuSkin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3be94" />
          <stop offset="100%" stopColor="#df9b6c" />
        </linearGradient>
      </defs>

      {/* Celebration stars */}
      {isCelebrate && (
        <g className="animate-twinkle">
          <polygon points="28,38 33,48 44,49 36,56 38,67 28,61 18,67 20,56 12,49 23,48" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
          <polygon points="170,30 174,39 184,40 177,46 179,56 170,51 161,56 163,46 156,40 166,39" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
          <circle cx="48" cy="22" r="5" fill="#ec4899" />
          <circle cx="152" cy="18" r="5" fill="#22c55e" />
        </g>
      )}

      {/* Thinking lightbulb */}
      {isThink && (
        <g transform="translate(148, 16)" className="animate-float-slow">
          <circle cx="18" cy="18" r="17" fill="#fef08a" opacity="0.65" />
          <path d="M18 5 C11 5 6 10 6 17 C6 22 10 25 12 29 L24 29 C26 25 30 22 30 17 C30 10 25 5 18 5 Z" fill="#facc15" stroke="#ca8a04" strokeWidth="2.5" />
          <rect x="13" y="29" width="10" height="5" rx="2" fill="#94a3b8" />
          <line x1="18" y1="0" x2="18" y2="-4" stroke="#eab308" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="34" y1="15" x2="39" y2="14" stroke="#eab308" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="2" y1="15" x2="-3" y2="14" stroke="#eab308" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {/* Red Backpack peeking behind */}
      <rect x="52" y="106" width="96" height="56" rx="20" fill="#ef4444" stroke="#991b1b" strokeWidth="3.5" />
      <rect x="58" y="114" width="84" height="16" rx="8" fill="#dc2626" />

      {/* Ground shadow or water ripples */}
      {!isBoat ? (
        <ellipse cx="100" cy="196" rx="44" ry="8" fill="#0f172a" opacity="0.14" />
      ) : (
        <g>
          <path d="M 18 184 Q 55 174 100 184 T 182 184" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
          <path d="M 32 195 Q 70 187 105 195 T 170 195" fill="none" stroke="#0ea5e9" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}

      {/* Legs & Shoes (unless inside canoe) */}
      {!isBoat && (
        <g>
          <rect x="75" y="156" width="16" height="24" rx="7" fill="url(#chinnuSkin)" stroke="#9a5b32" strokeWidth="2.5" />
          <rect x="109" y="156" width="16" height="24" rx="7" fill="url(#chinnuSkin)" stroke="#9a5b32" strokeWidth="2.5" />
          {/* Green shorts */}
          <path d="M 68 145 L 132 145 L 136 168 L 106 168 L 100 156 L 94 168 L 64 168 Z" fill="#22c55e" stroke="#15803d" strokeWidth="3" strokeLinejoin="round" />
          {/* Sneakers */}
          <rect x="68" y="176" width="26" height="15" rx="7" fill="#f97316" stroke="#9a3412" strokeWidth="2.5" />
          <rect x="106" y="176" width="26" height="15" rx="7" fill="#f97316" stroke="#9a3412" strokeWidth="2.5" />
          <rect x="70" y="185" width="22" height="5" rx="2" fill="#ffffff" />
          <rect x="108" y="185" width="22" height="5" rx="2" fill="#ffffff" />
        </g>
      )}

      {/* Torso (Sky Blue T-shirt + Backpack Straps) */}
      <rect x="66" y="102" width="68" height="48" rx="18" fill="url(#chinnuShirt)" stroke="#0369a1" strokeWidth="3.2" />
      {/* Backpack straps */}
      <rect x="74" y="102" width="10" height="44" rx="5" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
      <rect x="116" y="102" width="10" height="44" rx="5" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
      {/* Shirt pocket / compass badge */}
      <circle cx="100" cy="126" r="10" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
      <polygon points="100,119 103,126 100,133 97,126" fill="#ef4444" />

      {/* Left Arm */}
      {isCelebrate ? (
        <g>
          <path d="M 67 112 Q 44 86 38 64" fill="none" stroke="url(#chinnuSkin)" strokeWidth="14" strokeLinecap="round" />
          <circle cx="38" cy="62" r="8" fill="url(#chinnuSkin)" stroke="#9a5b32" strokeWidth="2.2" />
        </g>
      ) : (
        <g>
          <path d="M 67 114 Q 44 128 38 142" fill="none" stroke="url(#chinnuSkin)" strokeWidth="13" strokeLinecap="round" />
          <circle cx="38" cy="144" r="8" fill="url(#chinnuSkin)" stroke="#9a5b32" strokeWidth="2.2" />
          {/* Rolled map in left hand for wave/think */}
          {!isBoat && (
            <g transform="translate(22, 128) rotate(-25)">
              <rect x="0" y="0" width="26" height="11" rx="4" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
              <line x1="12" y1="0" x2="12" y2="11" stroke="#ef4444" strokeWidth="3" />
            </g>
          )}
        </g>
      )}

      {/* Right Arm */}
      {isCelebrate ? (
        <g>
          <path d="M 133 112 Q 156 86 162 64" fill="none" stroke="url(#chinnuSkin)" strokeWidth="14" strokeLinecap="round" />
          <circle cx="162" cy="62" r="8" fill="url(#chinnuSkin)" stroke="#9a5b32" strokeWidth="2.2" />
        </g>
      ) : isEncourage ? (
        <g>
          <path d="M 133 114 Q 158 106 164 88" fill="none" stroke="url(#chinnuSkin)" strokeWidth="13" strokeLinecap="round" />
          {/* Thumbs up hand */}
          <circle cx="166" cy="86" r="8" fill="url(#chinnuSkin)" stroke="#9a5b32" strokeWidth="2.2" />
          <rect x="163" y="70" width="6" height="14" rx="3" fill="url(#chinnuSkin)" stroke="#9a5b32" strokeWidth="2" />
        </g>
      ) : isThink ? (
        <g>
          <path d="M 133 114 Q 146 100 124 94" fill="none" stroke="url(#chinnuSkin)" strokeWidth="13" strokeLinecap="round" />
          <circle cx="122" cy="94" r="8" fill="url(#chinnuSkin)" stroke="#9a5b32" strokeWidth="2.2" />
        </g>
      ) : (
        <g>
          {/* Waving arm holding magnifying glass */}
          <path d="M 133 114 Q 158 94 162 76" fill="none" stroke="url(#chinnuSkin)" strokeWidth="13" strokeLinecap="round" />
          <circle cx="162" cy="74" r="8" fill="url(#chinnuSkin)" stroke="#9a5b32" strokeWidth="2.2" />
          {!isBoat && (
            <g transform="translate(154, 42) rotate(12)">
              <rect x="7" y="20" width="5" height="16" rx="2.5" fill="#92400e" />
              <circle cx="9.5" cy="11" r="11" fill="#bae6fd" stroke="#475569" strokeWidth="3.5" />
              <path d="M 5 7 Q 8 4 12 6" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {/* Kerala Wooden Canoe Boat if mood === 'boat' */}
      {isBoat && (
        <g>
          <path d="M 22 150 Q 100 176 178 150 L 160 178 Q 100 192 40 178 Z" fill="#b45309" stroke="#78350f" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M 30 152 Q 100 172 170 152" fill="none" stroke="#fcd34d" strokeWidth="3" strokeLinecap="round" />
          {/* Wooden Paddle */}
          <line x1="126" y1="128" x2="162" y2="188" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="164" cy="188" rx="9" ry="15" transform="rotate(-32 164 188)" fill="#f59e0b" stroke="#78350f" strokeWidth="2.5" />
        </g>
      )}

      {/* Head & Hair */}
      <circle cx="62" cy="74" r="8" fill="url(#chinnuSkin)" stroke="#9a5b32" strokeWidth="2.5" />
      <circle cx="138" cy="74" r="8" fill="url(#chinnuSkin)" stroke="#9a5b32" strokeWidth="2.5" />
      <circle cx="100" cy="72" r="36" fill="url(#chinnuSkin)" stroke="#9a5b32" strokeWidth="3" />

      {/* Dark curly hair peeking under hat */}
      <path d="M 64 64 Q 72 48 100 48 Q 128 48 136 64 Q 130 58 120 60 Q 100 54 80 60 Q 70 58 64 64 Z" fill="#1e293b" />

      {/* Warm rosy cheeks */}
      <ellipse cx="77" cy="82" rx="6" ry="3.5" fill="#fb7185" opacity="0.45" />
      <ellipse cx="123" cy="82" rx="6" ry="3.5" fill="#fb7185" opacity="0.45" />

      {/* Sparkling Eyes */}
      <g>
        <ellipse cx="84" cy="70" rx="5.5" ry="6.5" fill="#0f172a" />
        <circle cx="86" cy="68" r="2.2" fill="#ffffff" />
        <ellipse cx="116" cy="70" rx="5.5" ry="6.5" fill="#0f172a" />
        <circle cx="118" cy="68" r="2.2" fill="#ffffff" />
        {/* Happy eyebrows */}
        <path d="M 76 60 Q 84 56 91 60" fill="none" stroke="#1e293b" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 109 60 Q 116 56 124 60" fill="none" stroke="#1e293b" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Cute nose & expression mouth */}
      <circle cx="100" cy="77" r="2.3" fill="#c27a4d" />
      {isThink ? (
        <path d="M 93 88 Q 101 86 108 89" fill="none" stroke="#7c2d12" strokeWidth="3" strokeLinecap="round" />
      ) : (
        <g>
          <path d="M 86 85 Q 100 98 114 85 Z" fill="#dc2626" stroke="#7c2d12" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M 90 86 L 110 86" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {/* Bright Yellow Explorer Hat */}
      <g transform="translate(0, -4)">
        <path d="M 65 52 Q 68 20 100 20 Q 132 20 135 52 Z" fill="url(#chinnuHat)" stroke="#a16207" strokeWidth="3" />
        {/* Hat Ribbon */}
        <path d="M 66 46 Q 100 52 134 46" fill="none" stroke="#ef4444" strokeWidth="5.5" />
        {/* Hat Brim */}
        <ellipse cx="100" cy="53" rx="48" ry="11" fill="#fde047" stroke="#a16207" strokeWidth="3" />
        {/* Little Star Emblem on Hat */}
        <polygon points="100,25 103,31 110,32 105,36 106,43 100,39 94,43 95,36 90,32 97,31" fill="#38bdf8" stroke="#0369a1" strokeWidth="1.5" />
      </g>
    </svg>
  );
};
