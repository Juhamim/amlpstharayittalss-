import React from 'react';
import { INDIA_GEO_FEATURES, IndiaGeoFeature } from '../data/indiaData';
import { Language } from '../types';

interface IndiaSvgMapProps {
  lang: Language;
  selectedFeatureId: string | null;
  onSelectFeature: (feature: IndiaGeoFeature) => void;
}

export const IndiaSvgMap: React.FC<IndiaSvgMapProps> = ({
  lang,
  selectedFeatureId,
  onSelectFeature,
}) => {
  return (
    <div className="relative w-full max-w-lg mx-auto">
      <svg
        viewBox="0 0 420 430"
        className="w-full h-auto rounded-3xl border-4 border-white shadow-xl bg-gradient-to-b from-sky-200 to-cyan-100"
        role="img"
        aria-label={lang === 'en' ? 'Interactive Map of India' : 'ഇന്ത്യയുടെ ഭൂപടം'}
      >
        {/* Ocean Background */}
        <rect width="420" height="430" fill="#7dd3fc" />

        {/* Neighboring land backdrop */}
        <path d="M 0 0 L 420 0 L 420 190 L 340 205 L 300 220 L 290 190 L 90 195 L 40 215 L 0 210 Z" fill="#fef3c7" opacity="0.55" />

        {/* India Main Outline */}
        <path
          d="M 176 42 L 214 34 L 240 54 L 228 84 L 248 112 L 288 128 L 320 132 L 330 112 L 368 114 L 382 138 L 366 168 L 348 188 L 336 166 L 312 168 L 302 204 L 282 222 L 266 254 L 222 308 L 204 358 L 184 394 L 166 374 L 146 312 L 136 256 L 106 232 L 88 206 L 112 192 L 96 168 L 122 140 L 154 126 L 164 90 L 154 62 Z"
          fill="#fde68a"
          stroke="#b45309"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Himalayas Crown */}
        <path
          d="M 164 68 L 180 46 L 198 66 L 216 44 L 236 74 L 260 110 L 286 124"
          fill="none"
          stroke="#ffffff"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 164 68 L 180 46 L 198 66 L 216 44 L 236 74"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Thar Desert */}
        <ellipse cx="128" cy="166" rx="22" ry="18" fill="#fbbf24" opacity="0.7" />

        {/* Deccan Plateau */}
        <polygon points="154,234 236,234 196,336" fill="#fdba74" opacity="0.65" />

        {/* Kerala Highlighted at SW */}
        <path
          d="M 155 338 L 170 342 L 180 388 L 168 380 L 158 355 Z"
          fill="#22c55e"
          stroke="#14532d"
          strokeWidth="2"
        />

        {/* River Ganga & Godavari */}
        <path d="M 198 112 Q 240 156 294 186" fill="none" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
        <path d="M 154 260 Q 204 266 244 268" fill="none" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" />

        {/* Island Union Territories */}
        <g fill="#22c55e" stroke="#14532d" strokeWidth="1.2">
          <circle cx="118" cy="364" r="3.5" />
          <circle cx="126" cy="376" r="3" />
          <circle cx="348" cy="340" r="4" />
          <circle cx="352" cy="356" r="4" />
          <circle cx="354" cy="372" r="3.5" />
        </g>

        {/* Seas & Ocean Labels */}
        <text x="64" y="314" textAnchor="middle" fill="#0c4a6e" fontSize="11" fontWeight="800">
          {lang === 'en' ? 'Arabian Sea' : 'അറബിക്കടൽ'}
        </text>
        <text x="315" y="294" textAnchor="middle" fill="#0c4a6e" fontSize="11" fontWeight="800">
          {lang === 'en' ? 'Bay of Bengal' : 'ബംഗാൾ ഉൾക്കടൽ'}
        </text>
        <text x="200" y="416" textAnchor="middle" fill="#0c4a6e" fontSize="11.5" fontWeight="900">
          {lang === 'en' ? 'INDIAN OCEAN' : 'ഇന്ത്യൻ മഹാസമുദ്രം'}
        </text>

        {/* Neighboring Countries Labels */}
        <text x="68" y="114" textAnchor="middle" fill="#78350f" fontSize="9.5" fontWeight="800">
          {lang === 'en' ? 'Pakistan' : 'പാകിസ്താൻ'}
        </text>
        <text x="285" y="64" textAnchor="middle" fill="#78350f" fontSize="10" fontWeight="800">
          {lang === 'en' ? 'China' : 'ചൈന'}
        </text>
        <text x="268" y="114" textAnchor="middle" fill="#78350f" fontSize="9" fontWeight="800">
          {lang === 'en' ? 'Nepal' : 'നേപ്പാൾ'}
        </text>
        <text x="334" y="106" textAnchor="middle" fill="#78350f" fontSize="8.5" fontWeight="800">
          {lang === 'en' ? 'Bhutan' : 'ഭൂട്ടാൻ'}
        </text>
        <text x="312" y="190" textAnchor="middle" fill="#78350f" fontSize="8.5" fontWeight="800">
          {lang === 'en' ? 'Bangladesh' : 'ബംഗ്ലാദേശ്'}
        </text>

        {/* Sri Lanka Island */}
        <ellipse cx="222" cy="390" rx="11" ry="15" fill="#fde047" stroke="#a16207" strokeWidth="2" />
        <text x="255" y="394" fontSize="9.5" fontWeight="800" fill="#0f172a">
          {lang === 'en' ? 'Sri Lanka' : 'ശ്രീലങ്ക'}
        </text>

        {/* Asia Inset Box (Top Left) */}
        <g transform="translate(12, 12)">
          <rect width="84" height="66" rx="12" fill="#ffffff" fillOpacity="0.92" stroke="#0284c7" strokeWidth="2" />
          <path d="M 14 20 Q 42 8 70 22 Q 74 42 54 48 Q 38 42 20 38 Z" fill="#bbf7d0" stroke="#16a34a" strokeWidth="1.5" />
          <polygon points="38,34 48,34 43,49" fill="#f97316" />
          <text x="42" y="60" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#0369a1">
            {lang === 'en' ? 'India in Asia' : 'ഏഷ്യയിലെ ഇന്ത്യ'}
          </text>
        </g>

        {/* Clickable Interactive Feature Pins */}
        {INDIA_GEO_FEATURES.map((feat) => {
          const isSelected = selectedFeatureId === feat.id;
          return (
            <g
              key={feat.id}
              transform={`translate(${feat.x}, ${feat.y})`}
              onClick={() => onSelectFeature(feat)}
              className="cursor-pointer transition-transform hover:scale-125"
              role="button"
              tabIndex={0}
              aria-label={feat.title[lang]}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectFeature(feat);
                }
              }}
            >
              {isSelected && (
                <circle cx="0" cy="0" r="16" fill={feat.color} opacity="0.35" className="animate-ping" />
              )}
              <circle
                cx="0"
                cy="0"
                r={isSelected ? 11 : 8.5}
                fill={feat.color}
                stroke="#ffffff"
                strokeWidth="2.5"
              />
              <text x="0" y="3.5" textAnchor="middle" fontSize="9.5" fill="#ffffff" fontWeight="900">
                {feat.category === 'capital' ? '★' : '●'}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
