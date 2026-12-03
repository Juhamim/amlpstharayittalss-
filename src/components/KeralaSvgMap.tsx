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
        className="w-full h-auto rounded-3xl border-4 border-white shadow-xl bg-gradient-to-br from-sky-200 via-cyan-100 to-emerald-50"
        role="img"
        aria-label={lang === 'en' ? 'Interactive Map of Kerala with 14 Districts' : '14 ജില്ലകളുള്ള കേരളത്തിന്റെ ഭൂപടം'}
      >
        <defs>
          <linearGradient id="arabianSea" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <linearGradient id="easternLand" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
        </defs>

        {/* Surrounding land on East (Karnataka & Tamil Nadu) */}
        <rect x="0" y="0" width="360" height="450" fill="url(#easternLand)" />

        {/* Arabian Sea on West */}
        <path
          d="M 0 0 L 136 0 Q 124 45 142 95 Q 158 145 162 205 Q 170 265 160 322 Q 186 385 216 450 L 0 450 Z"
          fill="url(#arabianSea)"
        />

        {/* Sea Waves & Label */}
        <g stroke="#bae6fd" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.7">
          <path d="M 24 140 Q 42 132 60 140 T 96 140" />
          <path d="M 18 220 Q 38 212 58 220 T 94 220" />
          <path d="M 30 310 Q 50 302 70 310 T 106 310" />
        </g>
        <text
          x="58"
          y="270"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="13"
          fontWeight="800"
          transform="rotate(-70 58 270)"
          letterSpacing="1.2"
        >
          {lang === 'en' ? 'ARABIAN SEA' : 'അറബിക്കടൽ'}
        </text>

        {/* Neighbor States Labels */}
        <text x="275" y="42" textAnchor="middle" fill="#a16207" fontSize="11" fontWeight="800" opacity="0.85">
          {lang === 'en' ? 'KARNATAKA' : 'കർണാടക'}
        </text>
        <text x="305" y="295" textAnchor="middle" fill="#a16207" fontSize="11" fontWeight="800" opacity="0.85" transform="rotate(-72 305 295)">
          {lang === 'en' ? 'TAMIL NADU' : 'തമിഴ്നാട്'}
        </text>

        {/* Western Ghats Peaks */}
        {showLayers.ghats && (
          <g opacity="0.85">
            {[
              [246, 108],
              [286, 185],
              [274, 255],
              [254, 326],
              [240, 385],
            ].map(([mx, my], idx) => (
              <g key={idx} transform={`translate(${mx}, ${my})`}>
                <polygon points="-10,8 0,-10 10,8" fill="#15803d" stroke="#14532d" strokeWidth="1.2" />
                <polygon points="-4,-2 0,-10 4,-2" fill="#dcfce7" />
              </g>
            ))}
            <text
              x="295"
              y="142"
              textAnchor="middle"
              fill="#15803d"
              fontSize="10"
              fontWeight="800"
            >
              {lang === 'en' ? 'Western Ghats' : 'പശ്ചിമഘട്ടം'}
            </text>
          </g>
        )}

        {/* 14 Clickable Districts */}
        {KERALA_DISTRICTS.map((dist) => {
          const isSelected = selectedDistrictId === dist.id;
          const isVisited = visitedDistricts.includes(dist.id);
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
                fill={dist.color}
                fillOpacity={isSelected ? 1 : 0.88}
                stroke={isSelected ? '#0f172a' : '#ffffff'}
                strokeWidth={isSelected ? 3.5 : 2}
                strokeLinejoin="round"
              />
              {!hideLabels && (
                <text
                  x={dist.labelX}
                  y={dist.labelY}
                  textAnchor="middle"
                  fill="#0f172a"
                  fontSize={lang === 'ml' ? '7.3' : '8.2'}
                  fontWeight="800"
                  pointerEvents="none"
                >
                  {dist.name[lang]}
                </text>
              )}
              {isVisited && !hideLabels && (
                <text
                  x={dist.labelX + 14}
                  y={dist.labelY - 8}
                  fontSize="9"
                  pointerEvents="none"
                >
                  ⭐
                </text>
              )}
            </g>
          );
        })}

        {/* Rivers Layer (Bharathapuzha, Periyar, Pamba) */}
        {showLayers.rivers && (
          <g fill="none" stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" pointerEvents="none" opacity="0.82">
            {/* Bharathapuzha */}
            <path d="M 268 190 Q 225 182 162 178" />
            {/* Periyar */}
            <path d="M 254 252 Q 214 250 172 248" />
            {/* Pamba */}
            <path d="M 238 320 Q 204 316 176 306" />
          </g>
        )}

        {/* Backwaters Layer (Vembanad & Ashtamudi) */}
        {showLayers.backwaters && (
          <g pointerEvents="none">
            <ellipse cx="177" cy="296" rx="6" ry="20" fill="#0ea5e9" stroke="#ffffff" strokeWidth="1.2" opacity="0.9" />
            <circle cx="178" cy="348" r="5.5" fill="#0ea5e9" stroke="#ffffff" strokeWidth="1.2" opacity="0.9" />
          </g>
        )}

        {/* Capital City Star (Thiruvananthapuram) */}
        {showLayers.capital && (
          <g transform="translate(210, 412)" pointerEvents="none">
            <circle cx="0" cy="0" r="7" fill="#fef08a" stroke="#b45309" strokeWidth="1.5" />
            <text x="0" y="3.5" textAnchor="middle" fontSize="9">★</text>
          </g>
        )}

        {/* India Location Mini-Inset (Top Left) */}
        <g transform="translate(12, 12)">
          <rect x="0" y="0" width="76" height="86" rx="12" fill="#ffffff" fillOpacity="0.92" stroke="#38bdf8" strokeWidth="2" />
          <path
            d="M 35 12 L 48 16 L 46 28 L 62 32 L 58 46 L 42 54 L 36 70 L 28 54 L 18 42 L 22 26 Z"
            fill="#fed7aa"
            stroke="#c2410c"
            strokeWidth="1.5"
          />
          {/* Highlight Kerala on India Inset */}
          <path d="M 29 56 L 34 69 L 31 69 L 27 58 Z" fill="#16a34a" stroke="#14532d" strokeWidth="1" />
          <text x="38" y="81" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#0369a1">
            {lang === 'en' ? 'Kerala in India' : 'ഇന്ത്യയിലെ കേരളം'}
          </text>
        </g>

        {/* Compass Rose (Top Right) */}
        <g transform="translate(324, 38)">
          <circle cx="0" cy="0" r="20" fill="#ffffff" fillOpacity="0.9" stroke="#0284c7" strokeWidth="2" />
          <polygon points="0,-13 4,-2 0,2 -4,-2" fill="#ef4444" />
          <polygon points="0,13 4,2 0,-2 -4,2" fill="#64748b" />
          <text x="0" y="-14" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#b91c1c">N</text>
        </g>
      </svg>
    </div>
  );
};
