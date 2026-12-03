import React from 'react';

export const KeralaLandmarkSvg: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-full h-44',
}) => {
  switch (id) {
    case 'alappuzha-houseboat':
    case 'kollam-ashtamudi':
      return (
        <svg viewBox="0 0 260 180" className={className}>
          <defs>
            <linearGradient id="alpySky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="100%" stopColor="#7dd3fc" />
            </linearGradient>
          </defs>
          <rect width="260" height="180" rx="22" fill="url(#alpySky)" />
          <circle cx="210" cy="42" r="22" fill="#facc15" />
          <path d="M 0 112 L 260 112 L 260 180 L 0 180 Z" fill="#0ea5e9" />
          <path d="M 15 142 Q 70 132 125 142 T 235 142" fill="none" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" />
          {/* Palm tree */}
          <path d="M 35 114 Q 26 70 36 38" fill="none" stroke="#78350f" strokeWidth="8" strokeLinecap="round" />
          <path d="M 36 38 Q 6 32 4 54 Q 24 46 36 38 Z" fill="#16a34a" />
          <path d="M 36 38 Q 52 16 74 34 Q 52 38 36 38 Z" fill="#22c55e" />
          <path d="M 36 38 Q 14 14 38 12 Q 38 26 36 38 Z" fill="#4ade80" />
          {/* Kettuvallam Houseboat */}
          <g transform="translate(65, 76)" className="animate-float-slow">
            <path d="M 0 38 Q 68 56 142 38 L 126 56 Q 68 68 16 56 Z" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
            <path d="M 22 38 Q 68 -4 114 38 Z" fill="#eab308" stroke="#a16207" strokeWidth="2.5" />
            <path d="M 38 38 Q 68 10 98 38" fill="none" stroke="#92400e" strokeWidth="2.2" />
            <rect x="57" y="18" width="22" height="15" rx="4" fill="#e0f2fe" stroke="#78350f" strokeWidth="2" />
            <circle cx="132" cy="30" r="4" fill="#ef4444" />
          </g>
        </svg>
      );

    case 'munnar-tea':
      return (
        <svg viewBox="0 0 260 180" className={className}>
          <rect width="260" height="180" rx="22" fill="#bae6fd" />
          <circle cx="62" cy="40" r="18" fill="#fde047" />
          <ellipse cx="185" cy="42" rx="34" ry="14" fill="#ffffff" opacity="0.85" />
          <path d="M 0 118 Q 70 46 145 102 Q 200 54 260 105 L 260 180 L 0 180 Z" fill="#22c55e" />
          <path d="M 0 138 Q 95 88 180 134 Q 225 108 260 128 L 260 180 L 0 180 Z" fill="#16a34a" />
          {/* Tea row lines */}
          <path d="M 15 152 Q 80 125 145 155" fill="none" stroke="#86efac" strokeWidth="4" strokeDasharray="8 6" />
          <path d="M 110 165 Q 185 135 245 162" fill="none" stroke="#86efac" strokeWidth="4" strokeDasharray="8 6" />
          {/* Cute Nilgiri Tahr silhouette on rock */}
          <g transform="translate(185, 92)">
            <ellipse cx="18" cy="24" rx="14" ry="8" fill="#78350f" />
            <circle cx="29" cy="14" r="6" fill="#78350f" />
            <path d="M 28 8 Q 20 0 16 5" fill="none" stroke="#451a03" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="10" y1="30" x2="10" y2="40" stroke="#78350f" strokeWidth="3" />
            <line x1="24" y1="30" x2="24" y2="40" stroke="#78350f" strokeWidth="3" />
          </g>
        </svg>
      );

    case 'thrissur-pooram':
      return (
        <svg viewBox="0 0 260 180" className={className}>
          <rect width="260" height="180" rx="22" fill="#fef3c7" />
          <rect x="0" y="130" width="260" height="50" fill="#fde68a" />
          {/* Colorful Kudamattam Umbrellas */}
          <g transform="translate(46, 28)">
            <line x1="25" y1="22" x2="25" y2="115" stroke="#92400e" strokeWidth="4" />
            <path d="M 0 36 Q 25 2 50 36 Z" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
            <path d="M 2 36 L 48 36" stroke="#facc15" strokeWidth="4" strokeDasharray="4 3" />
            <circle cx="25" cy="14" r="4" fill="#facc15" />
          </g>
          <g transform="translate(105, 16)">
            <line x1="28" y1="22" x2="28" y2="128" stroke="#92400e" strokeWidth="4" />
            <path d="M 0 38 Q 28 0 56 38 Z" fill="#8b5cf6" stroke="#5b21b6" strokeWidth="2" />
            <path d="M 2 38 L 54 38" stroke="#fde047" strokeWidth="4.5" strokeDasharray="5 3" />
            <circle cx="28" cy="14" r="4.5" fill="#facc15" />
          </g>
          <g transform="translate(168, 28)">
            <line x1="25" y1="22" x2="25" y2="115" stroke="#92400e" strokeWidth="4" />
            <path d="M 0 36 Q 25 2 50 36 Z" fill="#06b6d4" stroke="#0e7490" strokeWidth="2" />
            <path d="M 2 36 L 48 36" stroke="#facc15" strokeWidth="4" strokeDasharray="4 3" />
            <circle cx="25" cy="14" r="4" fill="#facc15" />
          </g>
          {/* Chenda Drum */}
          <g transform="translate(108, 118)">
            <rect x="0" y="0" width="44" height="36" rx="6" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
            <ellipse cx="22" cy="0" rx="22" ry="7" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <line x1="8" y1="6" x2="14" y2="34" stroke="#facc15" strokeWidth="2" />
            <line x1="22" y1="6" x2="28" y2="34" stroke="#facc15" strokeWidth="2" />
            <line x1="36" y1="6" x2="30" y2="34" stroke="#facc15" strokeWidth="2" />
          </g>
        </svg>
      );

    case 'bekal-fort':
    case 'palakkad-fort':
    case 'theyyam-fort':
      return (
        <svg viewBox="0 0 260 180" className={className}>
          <rect width="260" height="180" rx="22" fill="#7dd3fc" />
          <rect x="0" y="122" width="260" height="58" fill="#0284c7" />
          <path d="M 0 135 Q 45 126 90 135 T 180 135 T 260 135" fill="none" stroke="#bae6fd" strokeWidth="3" />
          {/* Red Laterite Fort Bastion */}
          <path d="M 28 145 L 28 74 L 98 74 L 98 54 L 164 54 L 164 74 L 228 74 L 228 145 Z" fill="#c2410c" stroke="#7c2d12" strokeWidth="3" />
          {/* Battlements */}
          <rect x="34" y="64" width="14" height="12" fill="#ea580c" stroke="#7c2d12" strokeWidth="2" />
          <rect x="64" y="64" width="14" height="12" fill="#ea580c" stroke="#7c2d12" strokeWidth="2" />
          <rect x="106" y="42" width="14" height="12" fill="#ea580c" stroke="#7c2d12" strokeWidth="2" />
          <rect x="138" y="42" width="14" height="12" fill="#ea580c" stroke="#7c2d12" strokeWidth="2" />
          <rect x="178" y="64" width="14" height="12" fill="#ea580c" stroke="#7c2d12" strokeWidth="2" />
          <rect x="208" y="64" width="14" height="12" fill="#ea580c" stroke="#7c2d12" strokeWidth="2" />
          {/* Arch Door */}
          <path d="M 118 145 L 118 106 Q 131 92 144 106 L 144 145 Z" fill="#451a03" />
        </svg>
      );

    case 'wayanad-forest':
    case 'malappuram-nilambur':
    case 'pathanamthitta-river':
      return (
        <svg viewBox="0 0 260 180" className={className}>
          <rect width="260" height="180" rx="22" fill="#bbf7d0" />
          <path d="M 0 116 Q 60 66 130 96 Q 200 62 260 116 L 260 180 L 0 180 Z" fill="#16a34a" />
          {/* Waterfall */}
          <path d="M 118 76 Q 130 110 124 156 L 154 156 Q 146 110 144 76 Z" fill="#38bdf8" />
          <ellipse cx="138" cy="158" rx="46" ry="12" fill="#0ea5e9" />
          {/* Trees */}
          <g transform="translate(46, 76)">
            <rect x="12" y="34" width="10" height="28" fill="#78350f" />
            <circle cx="17" cy="24" r="24" fill="#15803d" />
            <circle cx="8" cy="16" r="14" fill="#22c55e" />
          </g>
          {/* Cute Baby Elephant */}
          <g transform="translate(174, 114)">
            <ellipse cx="26" cy="24" rx="22" ry="16" fill="#64748b" stroke="#334155" strokeWidth="2.5" />
            <circle cx="10" cy="18" r="12" fill="#64748b" stroke="#334155" strokeWidth="2.5" />
            <ellipse cx="18" cy="16" rx="7" ry="10" fill="#94a3b8" />
            <path d="M 0 20 Q -10 26 -6 36" fill="none" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
            <circle cx="6" cy="15" r="2" fill="#0f172a" />
            <rect x="12" y="34" width="8" height="14" rx="3" fill="#64748b" />
            <rect x="32" y="34" width="8" height="14" rx="3" fill="#64748b" />
          </g>
        </svg>
      );

    case 'kozhikode-beach':
    case 'kovalam-beach':
    default:
      return (
        <svg viewBox="0 0 260 180" className={className}>
          <defs>
            <linearGradient id="sunsetSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fb923c" />
              <stop offset="100%" stopColor="#fde047" />
            </linearGradient>
          </defs>
          <rect width="260" height="180" rx="22" fill="url(#sunsetSky)" />
          <circle cx="130" cy="96" r="32" fill="#fef08a" />
          <rect x="0" y="106" width="260" height="44" fill="#0284c7" />
          <path d="M 0 136 Q 130 124 260 144 L 260 180 L 0 180 Z" fill="#fcd34d" />
          {/* Red and white Lighthouse */}
          <g transform="translate(186, 36)">
            <polygon points="10,92 18,16 32,16 40,92" fill="#ffffff" stroke="#334155" strokeWidth="2.5" />
            <polygon points="14,54 16,35 34,35 36,54" fill="#ef4444" />
            <polygon points="11,82 13,65 37,65 39,82" fill="#ef4444" />
            <rect x="15" y="6" width="20" height="12" rx="3" fill="#facc15" stroke="#334155" strokeWidth="2" />
            <polygon points="13,7 25,-3 37,7" fill="#ef4444" />
          </g>
          {/* Palm */}
          <path d="M 42 154 Q 26 105 46 66" fill="none" stroke="#78350f" strokeWidth="8" strokeLinecap="round" />
          <path d="M 46 66 Q 14 54 10 80 Q 32 72 46 66 Z" fill="#15803d" />
          <path d="M 46 66 Q 74 48 84 74 Q 60 72 46 66 Z" fill="#22c55e" />
        </svg>
      );
  }
};

export const IndiaIllustrationSvg: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-full h-40',
}) => {
  switch (id) {
    case 'taj-mahal':
      return (
        <svg viewBox="0 0 240 170" className={className}>
          <rect width="240" height="170" rx="20" fill="#bae6fd" />
          <rect x="0" y="138" width="240" height="32" fill="#4ade80" />
          <rect x="108" y="138" width="24" height="32" fill="#38bdf8" />
          {/* Platform */}
          <rect x="34" y="122" width="172" height="18" rx="3" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
          {/* Minarets */}
          <rect x="40" y="54" width="10" height="68" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
          <circle cx="45" cy="50" r="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="190" y="54" width="10" height="68" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
          <circle cx="195" cy="50" r="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
          {/* Main Building */}
          <rect x="74" y="72" width="92" height="50" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
          <path d="M 90 72 Q 120 22 150 72 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
          <line x1="120" y1="36" x2="120" y2="24" stroke="#eab308" strokeWidth="3" />
          <path d="M 105 122 L 105 90 Q 120 76 135 90 L 135 122 Z" fill="#38bdf8" stroke="#64748b" strokeWidth="2" />
          <path d="M 82 118 L 82 96 Q 89 88 96 96 L 96 118 Z" fill="#cbd5e1" />
          <path d="M 144 118 L 144 96 Q 151 88 158 96 L 158 118 Z" fill="#cbd5e1" />
        </svg>
      );

    case 'red-fort':
      return (
        <svg viewBox="0 0 240 170" className={className}>
          <rect width="240" height="170" rx="20" fill="#fef3c7" />
          <rect x="0" y="136" width="240" height="34" fill="#22c55e" />
          {/* Red sandstone walls */}
          <rect x="26" y="76" width="188" height="62" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
          <rect x="86" y="54" width="68" height="84" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="2.5" />
          {/* Onion Domes */}
          <path d="M 82 54 Q 94 34 106 54 Z" fill="#f8fafc" stroke="#7f1d1d" strokeWidth="1.5" />
          <path d="M 134 54 Q 146 34 158 54 Z" fill="#f8fafc" stroke="#7f1d1d" strokeWidth="1.5" />
          {/* Indian Flag */}
          <line x1="120" y1="22" x2="120" y2="54" stroke="#334155" strokeWidth="2.5" />
          <rect x="120" y="22" width="26" height="6" fill="#f97316" />
          <rect x="120" y="28" width="26" height="6" fill="#ffffff" />
          <rect x="120" y="34" width="26" height="6" fill="#16a34a" />
          <path d="M 105 138 L 105 102 Q 120 86 135 102 L 135 138 Z" fill="#450a0a" />
        </svg>
      );

    case 'india-gate':
      return (
        <svg viewBox="0 0 240 170" className={className}>
          <rect width="240" height="170" rx="20" fill="#bae6fd" />
          <rect x="0" y="134" width="240" height="36" fill="#4ade80" />
          <rect x="64" y="32" width="112" height="18" rx="2" fill="#d97706" stroke="#78350f" strokeWidth="2" />
          <rect x="74" y="50" width="92" height="86" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />
          <path d="M 96 136 L 96 84 Q 120 62 144 84 L 144 136 Z" fill="#bae6fd" stroke="#78350f" strokeWidth="2.5" />
          <rect x="92" y="22" width="56" height="10" fill="#b45309" />
        </svg>
      );

    case 'qutub-minar':
      return (
        <svg viewBox="0 0 240 170" className={className}>
          <rect width="240" height="170" rx="20" fill="#e0f2fe" />
          <rect x="0" y="138" width="240" height="32" fill="#22c55e" />
          <polygon points="94,138 106,20 134,20 146,138" fill="#ea580c" stroke="#7c2d12" strokeWidth="2.5" />
          <rect x="102" y="42" width="36" height="7" rx="2" fill="#fed7aa" stroke="#7c2d12" strokeWidth="1.5" />
          <rect x="99" y="72" width="42" height="7" rx="2" fill="#fed7aa" stroke="#7c2d12" strokeWidth="1.5" />
          <rect x="96" y="102" width="48" height="7" rx="2" fill="#fed7aa" stroke="#7c2d12" strokeWidth="1.5" />
        </svg>
      );

    case 'gateway-of-india':
      return (
        <svg viewBox="0 0 240 170" className={className}>
          <rect width="240" height="170" rx="20" fill="#fde68a" />
          <rect x="0" y="130" width="240" height="40" fill="#0284c7" />
          <rect x="46" y="64" width="148" height="68" fill="#fbbf24" stroke="#92400e" strokeWidth="2.5" />
          <path d="M 96 132 L 96 88 Q 120 68 144 88 L 144 132 Z" fill="#38bdf8" stroke="#92400e" strokeWidth="2" />
          <path d="M 60 132 L 60 100 Q 70 90 80 100 L 80 132 Z" fill="#38bdf8" stroke="#92400e" strokeWidth="2" />
          <path d="M 160 132 L 160 100 Q 170 90 180 100 L 180 132 Z" fill="#38bdf8" stroke="#92400e" strokeWidth="2" />
          <path d="M 102 64 Q 120 40 138 64 Z" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
        </svg>
      );

    case 'charminar':
      return (
        <svg viewBox="0 0 240 170" className={className}>
          <rect width="240" height="170" rx="20" fill="#e0e7ff" />
          <rect x="0" y="138" width="240" height="32" fill="#94a3b8" />
          <rect x="66" y="76" width="108" height="62" fill="#fef3c7" stroke="#92400e" strokeWidth="2" />
          <rect x="64" y="34" width="14" height="104" fill="#fde68a" stroke="#92400e" strokeWidth="2" />
          <rect x="162" y="34" width="14" height="104" fill="#fde68a" stroke="#92400e" strokeWidth="2" />
          <rect x="88" y="42" width="11" height="40" fill="#fde68a" stroke="#92400e" strokeWidth="1.5" />
          <rect x="141" y="42" width="11" height="40" fill="#fde68a" stroke="#92400e" strokeWidth="1.5" />
          <path d="M 64 34 Q 71 20 78 34 Z" fill="#ffffff" stroke="#92400e" strokeWidth="1.5" />
          <path d="M 162 34 Q 169 20 176 34 Z" fill="#ffffff" stroke="#92400e" strokeWidth="1.5" />
          <path d="M 102 138 L 102 98 Q 120 82 138 98 L 138 138 Z" fill="#475569" />
        </svg>
      );

    case 'mysore-palace':
      return (
        <svg viewBox="0 0 240 170" className={className}>
          <rect width="240" height="170" rx="20" fill="#1e1b4b" />
          {/* Night festival sparkles */}
          <circle cx="40" cy="30" r="2.5" fill="#fde047" />
          <circle cx="200" cy="34" r="2.5" fill="#fde047" />
          <rect x="28" y="82" width="184" height="60" fill="#fbbf24" stroke="#facc15" strokeWidth="3" />
          <path d="M 95 82 Q 120 34 145 82 Z" fill="#e11d48" stroke="#fde047" strokeWidth="2.5" />
          <path d="M 38 82 Q 54 52 70 82 Z" fill="#e11d48" stroke="#fde047" strokeWidth="2" />
          <path d="M 170 82 Q 186 52 202 82 Z" fill="#e11d48" stroke="#fde047" strokeWidth="2" />
          <rect x="0" y="142" width="240" height="28" fill="#16a34a" />
        </svg>
      );

    case 'konark-sun-temple':
      return (
        <svg viewBox="0 0 240 170" className={className}>
          <rect width="240" height="170" rx="20" fill="#ffedd5" />
          <rect x="0" y="138" width="240" height="32" fill="#84cc16" />
          <polygon points="74,126 120,32 166,126" fill="#b45309" stroke="#78350f" strokeWidth="2.5" />
          <rect x="52" y="114" width="136" height="24" rx="4" fill="#d97706" stroke="#78350f" strokeWidth="2" />
          {/* Stone Chariot Wheels */}
          {[70, 120, 170].map((cx) => (
            <g key={cx} transform={`translate(${cx}, 130)`}>
              <circle cx="0" cy="0" r="18" fill="#f59e0b" stroke="#78350f" strokeWidth="3" />
              <circle cx="0" cy="0" r="4" fill="#78350f" />
              <line x1="-16" y1="0" x2="16" y2="0" stroke="#78350f" strokeWidth="2" />
              <line x1="0" y1="-16" x2="0" y2="16" stroke="#78350f" strokeWidth="2" />
            </g>
          ))}
        </svg>
      );

    case 'flag':
      return (
        <svg viewBox="0 0 220 160" className={className}>
          <rect width="220" height="160" rx="20" fill="#e0f2fe" />
          <line x1="48" y1="20" x2="48" y2="148" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
          <circle cx="48" cy="18" r="5" fill="#eab308" />
          <rect x="51" y="26" width="126" height="26" fill="#f97316" />
          <rect x="51" y="52" width="126" height="26" fill="#ffffff" />
          <rect x="51" y="78" width="126" height="26" fill="#16a34a" />
          <circle cx="114" cy="65" r="10.5" fill="none" stroke="#1d4ed8" strokeWidth="2.2" />
          <circle cx="114" cy="65" r="2.5" fill="#1d4ed8" />
          {[0, 45, 90, 135].map((deg) => (
            <line
              key={deg}
              x1="114"
              y1="55"
              x2="114"
              y2="75"
              stroke="#1d4ed8"
              strokeWidth="1.3"
              transform={`rotate(${deg} 114 65)`}
            />
          ))}
        </svg>
      );

    case 'tiger':
      return (
        <svg viewBox="0 0 220 160" className={className}>
          <rect width="220" height="160" rx="20" fill="#dcfce7" />
          <ellipse cx="110" cy="108" rx="46" ry="26" fill="#f97316" stroke="#7c2d12" strokeWidth="2.5" />
          <circle cx="110" cy="62" r="32" fill="#f97316" stroke="#7c2d12" strokeWidth="2.5" />
          <circle cx="84" cy="38" r="10" fill="#f97316" stroke="#7c2d12" strokeWidth="2.5" />
          <circle cx="136" cy="38" r="10" fill="#f97316" stroke="#7c2d12" strokeWidth="2.5" />
          <ellipse cx="110" cy="70" rx="18" ry="12" fill="#ffffff" />
          <polygon points="105,65 115,65 110,72" fill="#ef4444" />
          <circle cx="96" cy="56" r="4" fill="#0f172a" />
          <circle cx="124" cy="56" r="4" fill="#0f172a" />
          {/* Tiger Stripes */}
          <path d="M 106 33 L 110 44 L 114 33" fill="none" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 80 58 L 90 61" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
          <path d="M 140 58 L 130 61" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
          <path d="M 88 94 L 94 114" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
          <path d="M 132 94 L 126 114" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'peacock':
      return (
        <svg viewBox="0 0 220 160" className={className}>
          <rect width="220" height="160" rx="20" fill="#ecfeff" />
          {/* Feather Fan */}
          <circle cx="110" cy="78" r="56" fill="#10b981" stroke="#047857" strokeWidth="2.5" />
          {[35, 60, 85, 110, 135, 160, 185].map((x, idx) => (
            <g key={x}>
              <circle cx={x} cy={idx % 2 === 0 ? 44 : 34} r="9" fill="#0ea5e9" />
              <circle cx={x} cy={idx % 2 === 0 ? 44 : 34} r="4.5" fill="#facc15" />
            </g>
          ))}
          {/* Peacock Body */}
          <ellipse cx="110" cy="112" rx="18" ry="26" fill="#1d4ed8" />
          <circle cx="110" cy="76" r="13" fill="#2563eb" />
          <polygon points="110,78 122,82 110,85" fill="#f59e0b" />
          <circle cx="114" cy="74" r="2.2" fill="#ffffff" />
        </svg>
      );

    case 'lotus':
      return (
        <svg viewBox="0 0 220 160" className={className}>
          <rect width="220" height="160" rx="20" fill="#e0f2fe" />
          <ellipse cx="110" cy="126" rx="76" ry="18" fill="#22c55e" stroke="#15803d" strokeWidth="2.5" />
          <path d="M 110 38 Q 140 76 110 118 Q 80 76 110 38 Z" fill="#f472b6" stroke="#db2777" strokeWidth="2" />
          <path d="M 110 118 Q 62 104 58 64 Q 88 76 110 118 Z" fill="#f9a8d4" stroke="#db2777" strokeWidth="2" />
          <path d="M 110 118 Q 158 104 162 64 Q 132 76 110 118 Z" fill="#f9a8d4" stroke="#db2777" strokeWidth="2" />
          <path d="M 110 118 Q 42 116 40 92 Q 74 96 110 118 Z" fill="#fbcfe8" stroke="#db2777" strokeWidth="1.5" />
          <path d="M 110 118 Q 178 116 180 92 Q 146 96 110 118 Z" fill="#fbcfe8" stroke="#db2777" strokeWidth="1.5" />
        </svg>
      );

    case 'anthem':
      return (
        <svg viewBox="0 0 220 160" className={className}>
          <rect width="220" height="160" rx="20" fill="#ede9fe" />
          <rect x="44" y="34" width="132" height="92" rx="14" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
          <text x="110" y="70" textAnchor="middle" fill="#b45309" fontSize="18" fontWeight="bold">♪ ♫ ♪</text>
          <text x="110" y="96" textAnchor="middle" fill="#7c3aed" fontSize="14" fontWeight="bold">Jana Gana Mana</text>
          <text x="110" y="114" textAnchor="middle" fill="#475569" fontSize="11">52 Seconds</text>
        </svg>
      );

    case 'emblem':
    default:
      return (
        <svg viewBox="0 0 220 160" className={className}>
          <rect width="220" height="160" rx="20" fill="#fef3c7" />
          <rect x="58" y="106" width="104" height="24" rx="5" fill="#d97706" stroke="#78350f" strokeWidth="2" />
          <circle cx="110" cy="118" r="8" fill="#1d4ed8" />
          <circle cx="82" cy="70" r="16" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />
          <circle cx="138" cy="70" r="16" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />
          <circle cx="110" cy="64" r="20" fill="#fbbf24" stroke="#78350f" strokeWidth="2.5" />
          <circle cx="104" cy="60" r="2.5" fill="#451a03" />
          <circle cx="116" cy="60" r="2.5" fill="#451a03" />
          <text x="110" y="146" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="bold">SATYAMEVA JAYATE</text>
        </svg>
      );
  }
};
