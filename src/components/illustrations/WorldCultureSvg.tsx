import React from 'react';

export const FestivalSvg: React.FC<{ id: string; className?: string }> = ({ id, className = 'w-full h-36' }) => {
  switch (id) {
    case 'onam':
      return (
        <svg viewBox="0 0 200 140" className={className}>
          <rect width="200" height="140" rx="18" fill="#fef3c7" />
          {/* Athapookalam concentric flower rings */}
          <circle cx="100" cy="70" r="52" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
          <circle cx="100" cy="70" r="42" fill="#f97316" />
          <circle cx="100" cy="70" r="32" fill="#facc15" />
          <circle cx="100" cy="70" r="21" fill="#ec4899" />
          <circle cx="100" cy="70" r="11" fill="#ffffff" />
          <circle cx="100" cy="70" r="5" fill="#dc2626" />
        </svg>
      );
    case 'vishu':
      return (
        <svg viewBox="0 0 200 140" className={className}>
          <rect width="200" height="140" rx="18" fill="#fef9c3" />
          {/* Kanikonna Flowers + Nilavilakku */}
          <circle cx="52" cy="44" r="14" fill="#facc15" />
          <circle cx="68" cy="56" r="12" fill="#fde047" />
          <circle cx="48" cy="64" r="10" fill="#eab308" />
          <circle cx="148" cy="46" r="14" fill="#facc15" />
          <circle cx="134" cy="60" r="12" fill="#fde047" />
          {/* Brass Lamp */}
          <rect x="94" y="64" width="12" height="44" fill="#d97706" />
          <ellipse cx="100" cy="112" rx="24" ry="8" fill="#b45309" />
          <ellipse cx="100" cy="64" rx="20" ry="7" fill="#f59e0b" />
          <path d="M 100 38 Q 108 50 100 58 Q 92 50 100 38 Z" fill="#f97316" />
        </svg>
      );
    case 'christmas':
      return (
        <svg viewBox="0 0 200 140" className={className}>
          <rect width="200" height="140" rx="18" fill="#1e293b" />
          <polygon points="100,24 62,68 138,68" fill="#16a34a" />
          <polygon points="100,48 52,98 148,98" fill="#15803d" />
          <rect x="92" y="98" width="16" height="24" fill="#78350f" />
          <polygon points="100,10 104,19 114,20 106,26 108,35 100,30 92,35 94,26 86,20 96,19" fill="#facc15" />
          <circle cx="88" cy="60" r="4" fill="#ef4444" />
          <circle cx="114" cy="82" r="4" fill="#38bdf8" />
          <circle cx="80" cy="88" r="4" fill="#facc15" />
        </svg>
      );
    case 'eid':
      return (
        <svg viewBox="0 0 200 140" className={className}>
          <rect width="200" height="140" rx="18" fill="#064e3b" />
          {/* Crescent Moon */}
          <circle cx="88" cy="52" r="24" fill="#fde047" />
          <circle cx="98" cy="48" r="21" fill="#064e3b" />
          {/* Star */}
          <polygon points="116,42 119,48 126,49 121,54 122,61 116,57 110,61 111,54 106,49 113,48" fill="#fde047" />
          {/* Glowing Lantern */}
          <rect x="136" y="70" width="24" height="36" rx="6" fill="#f59e0b" stroke="#fde047" strokeWidth="2.5" />
          <path d="M 134 70 L 148 56 L 162 70 Z" fill="#fbbf24" />
          <rect x="44" y="88" width="42" height="36" rx="4" fill="#34d399" />
          <path d="M 42 88 Q 65 62 88 88 Z" fill="#fde047" />
        </svg>
      );
    case 'diwali':
      return (
        <svg viewBox="0 0 200 140" className={className}>
          <rect width="200" height="140" rx="18" fill="#3b0764" />
          {[56, 100, 144].map((x) => (
            <g key={x} transform={`translate(${x}, 86)`}>
              <path d="M -22 0 Q 0 24 22 0 Z" fill="#ea580c" stroke="#fed7aa" strokeWidth="2" />
              <path d="M 0 -28 Q 10 -12 0 0 Q -10 -12 0 -28 Z" fill="#facc15" />
            </g>
          ))}
          <circle cx="48" cy="36" r="4" fill="#facc15" />
          <circle cx="152" cy="34" r="4" fill="#f472b6" />
          <circle cx="100" cy="24" r="5" fill="#38bdf8" />
        </svg>
      );
    case 'holi':
      return (
        <svg viewBox="0 0 200 140" className={className}>
          <rect width="200" height="140" rx="18" fill="#fff1f2" />
          <circle cx="58" cy="64" r="30" fill="#ec4899" opacity="0.85" />
          <circle cx="104" cy="54" r="32" fill="#facc15" opacity="0.85" />
          <circle cx="142" cy="70" r="28" fill="#38bdf8" opacity="0.85" />
          <circle cx="88" cy="92" r="26" fill="#22c55e" opacity="0.8" />
          <circle cx="126" cy="96" r="22" fill="#a855f7" opacity="0.8" />
        </svg>
      );
    case 'pongal':
      return (
        <svg viewBox="0 0 200 140" className={className}>
          <rect width="200" height="140" rx="18" fill="#ecfccb" />
          <line x1="48" y1="22" x2="66" y2="120" stroke="#16a34a" strokeWidth="8" strokeLinecap="round" />
          <line x1="152" y1="22" x2="134" y2="120" stroke="#16a34a" strokeWidth="8" strokeLinecap="round" />
          <ellipse cx="100" cy="92" rx="34" ry="28" fill="#c2410c" stroke="#7c2d12" strokeWidth="3" />
          <ellipse cx="100" cy="68" rx="24" ry="9" fill="#ffffff" />
          <circle cx="92" cy="64" r="7" fill="#ffffff" />
          <circle cx="108" cy="64" r="7" fill="#ffffff" />
        </svg>
      );
    case 'thrissur-pooram':
    default:
      return (
        <svg viewBox="0 0 200 140" className={className}>
          <rect width="200" height="140" rx="18" fill="#fef3c7" />
          <path d="M 30 62 Q 55 24 80 62 Z" fill="#ef4444" />
          <path d="M 75 54 Q 100 14 125 54 Z" fill="#7c3aed" />
          <path d="M 120 62 Q 145 24 170 62 Z" fill="#0ea5e9" />
          <line x1="55" y1="62" x2="55" y2="120" stroke="#78350f" strokeWidth="4" />
          <line x1="100" y1="54" x2="100" y2="120" stroke="#78350f" strokeWidth="4" />
          <line x1="145" y1="62" x2="145" y2="120" stroke="#78350f" strokeWidth="4" />
        </svg>
      );
  }
};

export const VehicleSvg: React.FC<{ id: string; className?: string }> = ({ id, className = 'w-24 h-20' }) => {
  switch (id) {
    case 'bicycle':
      return (
        <svg viewBox="0 0 140 90" className={className}>
          <circle cx="34" cy="62" r="18" fill="none" stroke="#0f172a" strokeWidth="5" />
          <circle cx="106" cy="62" r="18" fill="none" stroke="#0f172a" strokeWidth="5" />
          <path d="M 34 62 L 60 36 L 94 36 L 66 62 Z" fill="none" stroke="#ef4444" strokeWidth="5" strokeLinejoin="round" />
          <line x1="94" y1="28" x2="106" y2="62" stroke="#334155" strokeWidth="5" />
          <line x1="52" y1="30" x2="66" y2="30" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'bus':
      return (
        <svg viewBox="0 0 140 90" className={className}>
          <rect x="14" y="22" width="112" height="48" rx="10" fill="#facc15" stroke="#a16207" strokeWidth="3" />
          <rect x="22" y="30" width="20" height="16" rx="3" fill="#bae6fd" />
          <rect x="48" y="30" width="20" height="16" rx="3" fill="#bae6fd" />
          <rect x="74" y="30" width="20" height="16" rx="3" fill="#bae6fd" />
          <rect x="100" y="30" width="18" height="22" rx="3" fill="#bae6fd" />
          <circle cx="38" cy="72" r="11" fill="#1e293b" stroke="#cbd5e1" strokeWidth="3" />
          <circle cx="102" cy="72" r="11" fill="#1e293b" stroke="#cbd5e1" strokeWidth="3" />
        </svg>
      );
    case 'car':
      return (
        <svg viewBox="0 0 140 90" className={className}>
          <path d="M 28 46 L 44 24 L 94 24 L 110 46 Z" fill="#ef4444" stroke="#991b1b" strokeWidth="3" />
          <rect x="16" y="44" width="108" height="26" rx="10" fill="#ef4444" stroke="#991b1b" strokeWidth="3" />
          <rect x="48" y="29" width="20" height="14" rx="2" fill="#e0f2fe" />
          <rect x="72" y="29" width="20" height="14" rx="2" fill="#e0f2fe" />
          <circle cx="40" cy="71" r="11" fill="#1e293b" stroke="#cbd5e1" strokeWidth="3" />
          <circle cx="100" cy="71" r="11" fill="#1e293b" stroke="#cbd5e1" strokeWidth="3" />
        </svg>
      );
    case 'train':
      return (
        <svg viewBox="0 0 140 90" className={className}>
          <rect x="16" y="26" width="54" height="42" rx="8" fill="#0284c7" stroke="#075985" strokeWidth="3" />
          <rect x="74" y="32" width="50" height="36" rx="6" fill="#38bdf8" stroke="#075985" strokeWidth="3" />
          <rect x="26" y="14" width="12" height="14" fill="#334155" />
          <rect x="24" y="34" width="16" height="14" rx="3" fill="#fef08a" />
          <rect x="46" y="34" width="16" height="14" rx="3" fill="#fef08a" />
          <circle cx="32" cy="71" r="9" fill="#1e293b" />
          <circle cx="56" cy="71" r="9" fill="#1e293b" />
          <circle cx="88" cy="71" r="9" fill="#1e293b" />
          <circle cx="112" cy="71" r="9" fill="#1e293b" />
        </svg>
      );
    case 'boat':
      return (
        <svg viewBox="0 0 140 90" className={className}>
          <path d="M 14 54 Q 70 76 126 54 L 112 74 Q 70 84 28 74 Z" fill="#b45309" stroke="#78350f" strokeWidth="3" />
          <path d="M 48 54 L 68 18 L 96 54 Z" fill="#facc15" stroke="#ca8a04" strokeWidth="2.5" />
          <path d="M 8 78 Q 70 70 132 78" fill="none" stroke="#0ea5e9" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'ship':
      return (
        <svg viewBox="0 0 140 90" className={className}>
          <polygon points="18,48 122,48 108,74 32,74" fill="#1e3a8a" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="38" y="30" width="64" height="18" rx="4" fill="#ffffff" stroke="#64748b" strokeWidth="2" />
          <rect x="64" y="14" width="14" height="16" fill="#ef4444" />
          <circle cx="52" cy="39" r="3.5" fill="#38bdf8" />
          <circle cx="68" cy="39" r="3.5" fill="#38bdf8" />
          <circle cx="84" cy="39" r="3.5" fill="#38bdf8" />
          <path d="M 10 78 Q 70 70 130 78" fill="none" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'aeroplane':
      return (
        <svg viewBox="0 0 140 90" className={className}>
          <path d="M 22 46 Q 70 30 120 46 Q 126 52 116 56 L 26 56 Z" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
          <polygon points="56,42 74,16 90,42" fill="#38bdf8" stroke="#0284c7" strokeWidth="2.5" />
          <polygon points="58,54 78,76 92,54" fill="#38bdf8" stroke="#0284c7" strokeWidth="2.5" />
          <polygon points="20,46 12,24 32,46" fill="#ef4444" />
          <circle cx="52" cy="48" r="3" fill="#0284c7" />
          <circle cx="66" cy="48" r="3" fill="#0284c7" />
          <circle cx="80" cy="48" r="3" fill="#0284c7" />
          <circle cx="94" cy="48" r="3" fill="#0284c7" />
        </svg>
      );
    case 'helicopter':
    default:
      return (
        <svg viewBox="0 0 140 90" className={className}>
          <line x1="24" y1="22" x2="114" y2="22" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
          <line x1="69" y1="22" x2="69" y2="34" stroke="#334155" strokeWidth="5" />
          <rect x="44" y="34" width="54" height="32" rx="14" fill="#10b981" stroke="#047857" strokeWidth="3" />
          <rect x="74" y="39" width="18" height="14" rx="5" fill="#bae6fd" />
          <path d="M 44 48 L 16 42 L 16 54 Z" fill="#10b981" stroke="#047857" strokeWidth="2.5" />
          <line x1="48" y1="74" x2="94" y2="74" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
  }
};

export const AnimalSvg: React.FC<{ id: string; className?: string }> = ({ id, className = 'w-20 h-20' }) => {
  switch (id) {
    case 'elephant':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="22" fill="#dcfce7" />
          <circle cx="62" cy="60" r="28" fill="#64748b" />
          <ellipse cx="34" cy="58" rx="14" ry="20" fill="#94a3b8" />
          <ellipse cx="90" cy="58" rx="14" ry="20" fill="#94a3b8" />
          <path d="M 62 72 Q 62 96 46 96" fill="none" stroke="#64748b" strokeWidth="10" strokeLinecap="round" />
          <circle cx="50" cy="52" r="4" fill="#0f172a" />
          <circle cx="74" cy="52" r="4" fill="#0f172a" />
        </svg>
      );
    case 'whale':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="22" fill="#dbeafe" />
          <ellipse cx="56" cy="68" rx="34" ry="22" fill="#2563eb" />
          <polygon points="88,68 106,52 106,84" fill="#1d4ed8" />
          <circle cx="38" cy="62" r="3.5" fill="#ffffff" />
          <path d="M 52 46 Q 44 26 32 32" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
          <path d="M 56 46 Q 64 26 76 32" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'camel':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="22" fill="#fef3c7" />
          <ellipse cx="64" cy="66" rx="28" ry="18" fill="#d97706" />
          <circle cx="64" cy="48" r="14" fill="#d97706" />
          <path d="M 40 66 Q 26 52 28 36" fill="none" stroke="#d97706" strokeWidth="11" strokeLinecap="round" />
          <circle cx="26" cy="34" r="9" fill="#d97706" />
          <line x1="46" y1="80" x2="46" y2="104" stroke="#b45309" strokeWidth="6" strokeLinecap="round" />
          <line x1="82" y1="80" x2="82" y2="104" stroke="#b45309" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'octopus':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="22" fill="#cffafe" />
          <circle cx="60" cy="48" r="24" fill="#ec4899" />
          <circle cx="52" cy="46" r="3.5" fill="#0f172a" />
          <circle cx="68" cy="46" r="3.5" fill="#0f172a" />
          {[32, 46, 60, 74, 88].map((x) => (
            <path key={x} d={`M ${x} 66 Q ${x - 6} 86 ${x + 4} 98`} fill="none" stroke="#db2777" strokeWidth="7" strokeLinecap="round" />
          ))}
        </svg>
      );
    case 'crocodile':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="22" fill="#d1fae5" />
          <ellipse cx="60" cy="70" rx="40" ry="14" fill="#16a34a" />
          <rect x="20" y="56" width="32" height="14" rx="7" fill="#22c55e" />
          <circle cx="48" cy="54" r="5" fill="#facc15" />
          <circle cx="48" cy="54" r="2" fill="#0f172a" />
        </svg>
      );
    case 'frog':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="22" fill="#ecfeff" />
          <ellipse cx="60" cy="74" rx="28" ry="20" fill="#4ade80" stroke="#15803d" strokeWidth="2.5" />
          <circle cx="46" cy="52" r="9" fill="#4ade80" stroke="#15803d" strokeWidth="2.5" />
          <circle cx="74" cy="52" r="9" fill="#4ade80" stroke="#15803d" strokeWidth="2.5" />
          <circle cx="46" cy="52" r="3.5" fill="#0f172a" />
          <circle cx="74" cy="52" r="3.5" fill="#0f172a" />
          <path d="M 48 76 Q 60 86 72 76" fill="none" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'fennec-fox':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="22" fill="#ffedd5" />
          <polygon points="32,26 48,54 24,58" fill="#fb923c" />
          <polygon points="88,26 72,54 96,58" fill="#fb923c" />
          <circle cx="60" cy="68" r="24" fill="#fdba74" />
          <circle cx="52" cy="64" r="3.5" fill="#0f172a" />
          <circle cx="68" cy="64" r="3.5" fill="#0f172a" />
          <circle cx="60" cy="76" r="3.5" fill="#0f172a" />
        </svg>
      );
    case 'tiger':
    default:
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="22" fill="#dcfce7" />
          <circle cx="60" cy="64" r="28" fill="#f97316" stroke="#7c2d12" strokeWidth="2.5" />
          <circle cx="38" cy="42" r="8" fill="#f97316" />
          <circle cx="82" cy="42" r="8" fill="#f97316" />
          <circle cx="50" cy="58" r="3.5" fill="#0f172a" />
          <circle cx="70" cy="58" r="3.5" fill="#0f172a" />
          <ellipse cx="60" cy="70" rx="12" ry="8" fill="#ffffff" />
          <polygon points="56,66 64,66 60,72" fill="#ef4444" />
        </svg>
      );
  }
};

export const HistoryArtifactSvg: React.FC<{ id: string; className?: string }> = ({ id, className = 'w-20 h-20' }) => {
  switch (id) {
    case 'clay-pot':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="22" fill="#ffedd5" />
          <ellipse cx="60" cy="70" rx="30" ry="26" fill="#c2410c" stroke="#7c2d12" strokeWidth="3" />
          <rect x="44" y="34" width="32" height="14" rx="4" fill="#ea580c" stroke="#7c2d12" strokeWidth="2.5" />
          <ellipse cx="60" cy="34" rx="18" ry="5" fill="#7c2d12" />
        </svg>
      );
    case 'old-coins':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="22" fill="#fef3c7" />
          <circle cx="48" cy="54" r="22" fill="#eab308" stroke="#854d0e" strokeWidth="3" />
          <circle cx="72" cy="68" r="22" fill="#facc15" stroke="#854d0e" strokeWidth="3" />
          <text x="72" y="74" textAnchor="middle" fill="#854d0e" fontSize="16" fontWeight="bold">★</text>
        </svg>
      );
    case 'traditional-lamp':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="22" fill="#fef9c3" />
          <rect x="55" y="48" width="10" height="44" fill="#d97706" />
          <ellipse cx="60" cy="94" rx="22" ry="7" fill="#b45309" />
          <ellipse cx="60" cy="48" rx="18" ry="6" fill="#f59e0b" />
          <path d="M 60 22 Q 68 34 60 44 Q 52 34 60 22 Z" fill="#f97316" />
        </svg>
      );
    case 'palm-leaf':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="22" fill="#ecfccb" />
          <rect x="20" y="42" width="80" height="36" rx="5" fill="#fde68a" stroke="#92400e" strokeWidth="3" />
          <circle cx="34" cy="60" r="4" fill="#78350f" />
          <circle cx="86" cy="60" r="4" fill="#78350f" />
          <line x1="44" y1="54" x2="76" y2="54" stroke="#92400e" strokeWidth="2.5" />
          <line x1="44" y1="64" x2="76" y2="64" stroke="#92400e" strokeWidth="2.5" />
        </svg>
      );
    case 'ancient-tools':
    default:
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="22" fill="#e2e8f0" />
          <line x1="36" y1="90" x2="74" y2="34" stroke="#78350f" strokeWidth="8" strokeLinecap="round" />
          <polygon points="58,28 92,38 78,56 54,42" fill="#64748b" stroke="#334155" strokeWidth="2.5" />
        </svg>
      );
  }
};

export const BadgeSvg: React.FC<{ iconKey: string; unlocked: boolean; className?: string }> = ({
  iconKey,
  unlocked,
  className = 'w-24 h-24',
}) => {
  const symbolMap: Record<string, { bg: string; emoji: string }> = {
    'little-explorer': { bg: '#facc15', emoji: '🌟' },
    'map-master': { bg: '#38bdf8', emoji: '🧭' },
    'heritage-hero': { bg: '#fb923c', emoji: '🏛️' },
    'kerala-champion': { bg: '#22c55e', emoji: '🌴' },
    'india-star': { bg: '#f97316', emoji: '🇮🇳' },
    'nature-guardian': { bg: '#84cc16', emoji: '🌿' },
    'quiz-genius': { bg: '#a855f7', emoji: '💡' },
    'super-social-scientist': { bg: '#ec4899', emoji: '🏆' },
  };
  const cfg = symbolMap[iconKey] || symbolMap['little-explorer'];

  return (
    <svg viewBox="0 0 120 120" className={`${className} ${unlocked ? '' : 'grayscale opacity-45'}`}>
      <defs>
        <radialGradient id={`badge-${iconKey}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="40%" stopColor={cfg.bg} />
          <stop offset="100%" stopColor="#92400e" />
        </radialGradient>
      </defs>
      {/* Ribbon tails */}
      <polygon points="38,82 32,114 50,104 58,114 58,82" fill="#ef4444" />
      <polygon points="62,82 62,114 70,104 88,114 82,82" fill="#ef4444" />
      {/* Scalloped Medal Rim */}
      <circle cx="60" cy="54" r="42" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
      <circle cx="60" cy="54" r="34" fill={`url(#badge-${iconKey})`} stroke="#ffffff" strokeWidth="3" />
      <text x="60" y="64" textAnchor="middle" fontSize="30">{cfg.emoji}</text>
    </svg>
  );
};
