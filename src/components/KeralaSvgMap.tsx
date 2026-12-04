import React from 'react';
import { KERALA_DISTRICTS } from '../data/keralaDistricts';
import { KeralaDistrict, Language } from '../types';

interface KeralaSvgMapProps {
  lang: Language;
  selectedDistrictId: string | null;
  visitedDistricts?: string[];
  onSelectDistrict: (district: KeralaDistrict) => void;
  showLayers?: {
    capital?: boolean;
    rivers?: boolean;
    backwaters?: boolean;
    ghats?: boolean;
  };
  hideLabels?: boolean;
}

const TERRAIN_SHADES = [
  '#4d7c4f',
  '#5a8a56',
  '#66965d',
  '#528253',
  '#6ea062',
  '#7ba868',
  '#588755',
  '#4b794e',
  '#3f6b47',
  '#61915b',
  '#507f57',
  '#49754d',
  '#598a5b',
  '#4f7e51',
];

export const KeralaSvgMap: React.FC<KeralaSvgMapProps> = ({
  lang,
  selectedDistrictId,
  visitedDistricts = [],
  onSelectDistrict,
  showLayers = { capital: true, rivers: true, backwaters: true, ghats: true },
  hideLabels = false,
}) => {
  return (
    <div className="relative w-full max-w-md mx-auto">
      <svg
        viewBox="0 0 360 450"
        className="w-full h-auto rounded-2xl border border-slate-300 shadow-lg bg-slate-900"
        role="img"
        aria-label={lang === 'en' ? 'Geographic Map of Kerala with 14 Districts' : '14 ജില്ലകളുള്ള കേരളത്തിന്റെ ഭൂമിശാസ്ത്ര ഭൂപടം'}
      >
        <defs>
          <linearGradient id="realArabianSea" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#164e63" />
            <stop offset="60%" stopColor="#0e7490" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <linearGradient id="neighborPlateau" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d6d3c4" />
            <stop offset="100%" stopColor="#bfb89e" />
          </linearGradient>
          <filter id="terrainShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="1" dy="2" stdDeviation="2" floodColor="#0f172a" floodOpacity="0.25" />
          </filter>
        </defs>

        {/* Neighboring Deccan plateau */}
        <rect x="0" y="0" width="360" height="450" fill="url(#neighborPlateau)" />

        {/* Arabian Sea bathymetry */}
        <path
          d="M 0 0 L 136 0 Q 124 45 142 95 Q 158 145 162 205 Q 170 265 160 322 Q 186 385 216 450 L 0 450 Z"
          fill="url(#realArabianSea)"
        />
        {/* Subtle coastal shelf contour */}
        <path
          d="M 122 0 Q 112 45 128 95 Q 144 145 148 205 Q 156 265 146 322 Q 172 385 200 450"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="1.5"
          opacity="0.35"
        />

        <text
          x="56"
          y="270"
          textAnchor="middle"
          fill="#e0f2fe"
          fontSize="12.5"
          fontWeight="700"
          transform="rotate(-70 56 270)"
          letterSpacing="1.4"
          opacity="0.9"
        >
          {lang === 'en' ? 'ARABIAN SEA' : 'അറബിക്കടൽ'}
        </text>

        {/* Neighbor States Labels */}
        <text x="275" y="42" textAnchor="middle" fill="#57534e" fontSize="10.5" fontWeight="700">
          {lang === 'en' ? 'KARNATAKA' : 'കർണാടക'}
        </text>
        <text x="305" y="295" textAnchor="middle" fill="#57534e" fontSize="10.5" fontWeight="700" transform="rotate(-72 305 295)">
          {lang === 'en' ? 'TAMIL NADU' : 'തമിഴ്നാട്'}
        </text>

        {/* Western Ghats Topographic Ridge */}
        {showLayers.ghats && (
          <g opacity="0.65">
            <path
              d="M 220 74 Q 252 125 268 188 Q 272 246 254 316 Q 244 365 232 410"
              fill="none"
              stroke="#365314"
              strokeWidth="14"
              strokeLinecap="round"
              opacity="0.28"
            />
            <text x="296" y="142" textAnchor="middle" fill="#365314" fontSize="9.5" fontWeight="700">
              {lang === 'en' ? 'Western Ghats' : 'പശ്ചിമഘട്ടം'}
            </text>
          </g>
        )}

        {/* 14 Districts in Topographic Relief Palette */}
        <g filter="url(#terrainShadow)">
          {KERALA_DISTRICTS.map((dist, idx) => {
            const isSelected = selectedDistrictId === dist.id;
            const isVisited = visitedDistricts.includes(dist.id);
            const fillHex = isSelected ? '#d97706' : TERRAIN_SHADES[idx % TERRAIN_SHADES.length];
            return (
              <g
                key={dist.id}
                onClick={() => onSelectDistrict(dist)}
                className="cursor-pointer transition-all duration-200 hover:brightness-110"
                role="button"
                tabIndex={0}
                aria-label={dist.name[lang]}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectDistrict(dist);
                  }
                }}
              >
                <path
                  d={dist.svgPath}
                  fill={fillHex}
                  fillOpacity={isSelected ? 0.96 : 0.92}
                  stroke={isSelected ? '#fef08a' : '#e2e8f0'}
                  strokeWidth={isSelected ? 2.8 : 1.1}
                  strokeLinejoin="round"
                />
                {!hideLabels && (
                  <text
                    x={dist.labelX}
                    y={dist.labelY}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize={lang === 'ml' ? '7.2' : '8'}
                    fontWeight="700"
                    pointerEvents="none"
                    style={{ textShadow: '0 1px 2px rgba(0,0,0,0.75)' }}
                  >
                    {dist.name[lang]}
                  </text>
                )}
                {isVisited && !hideLabels && (
                  <circle cx={dist.labelX + 14} cy={dist.labelY - 8} r="2.6" fill="#fde047" pointerEvents="none" />
                )}
              </g>
            );
          })}
        </g>

        {/* Rivers Layer */}
        {showLayers.rivers && (
          <g fill="none" stroke="#38bdf8" strokeWidth="1.9" strokeLinecap="round" pointerEvents="none" opacity="0.88">
            <path d="M 268 190 Q 225 182 162 178" />
            <path d="M 254 252 Q 214 250 172 248" />
            <path d="M 238 320 Q 204 316 176 306" />
          </g>
        )}

        {/* Backwaters Layer */}
        {showLayers.backwaters && (
          <g pointerEvents="none">
            <ellipse cx="177" cy="296" rx="5.5" ry="19" fill="#0284c7" stroke="#bae6fd" strokeWidth="1" opacity="0.9" />
            <circle cx="178" cy="348" r="5" fill="#0284c7" stroke="#bae6fd" strokeWidth="1" opacity="0.9" />
          </g>
        )}

        {/* Capital City Marker */}
        {showLayers.capital && (
          <g transform="translate(210, 412)" pointerEvents="none">
            <circle cx="0" cy="0" r="5.5" fill="#dc2626" stroke="#ffffff" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="2" fill="#ffffff" />
          </g>
        )}

        {/* India Location Mini-Inset */}
        <g transform="translate(12, 12)">
          <rect x="0" y="0" width="80" height="86" rx="8" fill="#0f172a" fillOpacity="0.82" stroke="#94a3b8" strokeWidth="1.2" />
          <path
            d="M 36 12 L 49 16 L 47 28 L 63 32 L 59 46 L 43 54 L 37 70 L 29 54 L 19 42 L 23 26 Z"
            fill="#94a3b8"
            stroke="#e2e8f0"
            strokeWidth="1"
          />
          <path d="M 30 56 L 35 69 L 32 69 L 28 58 Z" fill="#22c55e" />
          <text x="40" y="81" textAnchor="middle" fontSize="7" fontWeight="700" fill="#f8fafc">
            {lang === 'en' ? 'Kerala in India' : 'ഇന്ത്യയിലെ കേരളം'}
          </text>
        </g>

        {/* Realistic Cartographic Compass Rose */}
        <g transform="translate(324, 38)">
          <circle cx="0" cy="0" r="19" fill="#0f172a" fillOpacity="0.75" stroke="#cbd5e1" strokeWidth="1.2" />
          <polygon points="0,-13 3.5,-2 0,2 -3.5,-2" fill="#ef4444" />
          <polygon points="0,13 3.5,2 0,-2 -3.5,2" fill="#cbd5e1" />
          <text x="0" y="-14" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#fca5a5">
            {lang === 'en' ? 'N' : 'വ'}
          </text>
        </g>
      </svg>
    </div>
  );
};
