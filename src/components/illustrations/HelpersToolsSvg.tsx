import React from 'react';

export const HelperSvg: React.FC<{ id: string; className?: string }> = ({ id, className = 'w-28 h-28' }) => {
  const outfits: Record<string, { bg: string; shirt: string; hat?: string; prop: string }> = {
    doctor: { bg: '#e0f2fe', shirt: '#ffffff', hat: 'head-mirror', prop: '#0284c7' },
    nurse: { bg: '#fce7f3', shirt: '#f472b6', hat: 'nurse-cap', prop: '#e11d48' },
    teacher: { bg: '#fef3c7', shirt: '#f59e0b', prop: '#16a34a' },
    farmer: { bg: '#dcfce7', shirt: '#22c55e', hat: 'straw', prop: '#78350f' },
    police: { bg: '#e0e7ff', shirt: '#1e3a8a', hat: 'police-cap', prop: '#facc15' },
    firefighter: { bg: '#fee2e2', shirt: '#dc2626', hat: 'helmet-red', prop: '#facc15' },
    fisherman: { bg: '#cffafe', shirt: '#0ea5e9', hat: 'bandana', prop: '#b45309' },
    carpenter: { bg: '#fef9c3', shirt: '#d97706', prop: '#78350f' },
    tailor: { bg: '#f3e8ff', shirt: '#9333ea', prop: '#ec4899' },
    postman: { bg: '#ffedd5', shirt: '#c2410c', hat: 'post-cap', prop: '#ef4444' },
    driver: { bg: '#ccfbf1', shirt: '#0d9488', hat: 'driver-cap', prop: '#334155' },
    shopkeeper: { bg: '#ecfccb', shirt: '#65a30d', prop: '#f59e0b' },
  };
  const style = outfits[id] || outfits.doctor;

  return (
    <svg viewBox="0 0 160 160" className={className}>
      <rect width="160" height="160" rx="28" fill={style.bg} />
      {/* Body */}
      <path d="M 42 152 Q 44 106 80 106 Q 116 106 118 152 Z" fill={style.shirt} stroke="#334155" strokeWidth="3" />
      {/* Collar / Coat / Apron details */}
      {id === 'doctor' && (
        <path d="M 58 108 Q 56 132 80 136 Q 104 132 102 108" fill="none" stroke="#0284c7" strokeWidth="4" />
      )}
      {id === 'firefighter' && (
        <rect x="48" y="128" width="64" height="10" rx="3" fill="#fde047" />
      )}
      {id === 'tailor' && (
        <path d="M 58 106 Q 80 132 102 106" fill="none" stroke="#facc15" strokeWidth="5" strokeDasharray="5 3" />
      )}
      {id === 'police' && (
        <polygon points="94,120 97,126 104,126 99,130 101,136 94,132 87,136 89,130 84,126 91,126" fill="#facc15" />
      )}
      {/* Head */}
      <circle cx="80" cy="70" r="30" fill="#efba90" stroke="#9a5b32" strokeWidth="3" />
      <path d="M 52 64 Q 58 40 80 40 Q 102 40 108 64 Q 95 54 80 56 Q 65 54 52 64 Z" fill="#1e293b" />
      {/* Eyes & Big Friendly Smile */}
      <circle cx="69" cy="68" r="4" fill="#0f172a" />
      <circle cx="91" cy="68" r="4" fill="#0f172a" />
      <circle cx="70.5" cy="66.5" r="1.4" fill="#ffffff" />
      <circle cx="92.5" cy="66.5" r="1.4" fill="#ffffff" />
      <path d="M 69 80 Q 80 90 91 80" fill="none" stroke="#7c2d12" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="62" cy="76" rx="4.5" ry="2.5" fill="#fb7185" opacity="0.5" />
      <ellipse cx="98" cy="76" rx="4.5" ry="2.5" fill="#fb7185" opacity="0.5" />

      {/* Special Hats */}
      {style.hat === 'nurse-cap' && (
        <g transform="translate(58, 22)">
          <rect x="0" y="6" width="44" height="16" rx="4" fill="#ffffff" stroke="#be185d" strokeWidth="2.5" />
          <line x1="22" y1="9" x2="22" y2="19" stroke="#e11d48" strokeWidth="3" />
          <line x1="17" y1="14" x2="27" y2="14" stroke="#e11d48" strokeWidth="3" />
        </g>
      )}
      {style.hat === 'straw' && (
        <g>
          <path d="M 52 46 Q 80 20 108 46 Z" fill="#facc15" stroke="#a16207" strokeWidth="2.5" />
          <ellipse cx="80" cy="46" rx="42" ry="8" fill="#fde047" stroke="#a16207" strokeWidth="2.5" />
        </g>
      )}
      {style.hat === 'police-cap' && (
        <g>
          <path d="M 52 44 L 60 24 L 100 24 L 108 44 Z" fill="#1e3a8a" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="48" y="42" width="64" height="7" rx="3" fill="#0f172a" />
          <circle cx="80" cy="34" r="4" fill="#facc15" />
        </g>
      )}
      {style.hat === 'helmet-red' && (
        <g>
          <path d="M 48 48 Q 80 18 112 48 Z" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2.5" />
          <rect x="64" y="32" width="32" height="8" rx="3" fill="#fde047" />
        </g>
      )}
      {(style.hat === 'post-cap' || style.hat === 'driver-cap') && (
        <g>
          <path d="M 54 44 Q 80 22 106 44 Z" fill={style.shirt} stroke="#334155" strokeWidth="2.5" />
          <rect x="50" y="42" width="60" height="6" rx="3" fill="#334155" />
        </g>
      )}
      {id === 'teacher' && (
        <g>
          <circle cx="69" cy="68" r="8" fill="none" stroke="#334155" strokeWidth="2" />
          <circle cx="91" cy="68" r="8" fill="none" stroke="#334155" strokeWidth="2" />
          <line x1="77" y1="68" x2="83" y2="68" stroke="#334155" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
};

export const ToolSvg: React.FC<{ id: string; className?: string }> = ({ id, className = 'w-20 h-20' }) => {
  switch (id) {
    case 'doctor':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="24" fill="#e0f2fe" />
          <path d="M 36 28 Q 30 62 60 66 Q 90 62 84 28" fill="none" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" />
          <path d="M 60 66 L 60 88 Q 60 98 76 92" fill="none" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          <circle cx="84" cy="88" r="12" fill="#94a3b8" stroke="#334155" strokeWidth="3" />
          <circle cx="84" cy="88" r="5" fill="#e0f2fe" />
        </svg>
      );
    case 'nurse':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="24" fill="#fce7f3" />
          <rect x="22" y="34" width="76" height="58" rx="12" fill="#ffffff" stroke="#db2777" strokeWidth="3.5" />
          <rect x="46" y="22" width="28" height="12" rx="4" fill="#db2777" />
          <rect x="54" y="48" width="12" height="30" rx="3" fill="#ef4444" />
          <rect x="45" y="57" width="30" height="12" rx="3" fill="#ef4444" />
        </svg>
      );
    case 'teacher':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="24" fill="#fef3c7" />
          <rect x="16" y="24" width="88" height="62" rx="8" fill="#14532d" stroke="#92400e" strokeWidth="6" />
          <text x="60" y="54" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">A B C</text>
          <text x="60" y="74" textAnchor="middle" fill="#fde047" fontSize="14" fontWeight="bold">1 + 2 = 3</text>
          <rect x="34" y="88" width="20" height="6" rx="2" fill="#ffffff" />
        </svg>
      );
    case 'farmer':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="24" fill="#dcfce7" />
          <path d="M 24 88 L 76 54 L 94 26" fill="none" stroke="#92400e" strokeWidth="7" strokeLinecap="round" />
          <path d="M 52 70 Q 74 96 92 88 L 72 62 Z" fill="#64748b" stroke="#334155" strokeWidth="2.5" />
          <circle cx="92" cy="40" r="8" fill="#facc15" />
          <path d="M 22 92 Q 60 86 98 94" fill="none" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'police':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="24" fill="#e0e7ff" />
          <circle cx="68" cy="64" r="22" fill="#cbd5e1" stroke="#334155" strokeWidth="3.5" />
          <rect x="26" y="48" width="42" height="16" rx="4" fill="#cbd5e1" stroke="#334155" strokeWidth="3.5" />
          <circle cx="68" cy="64" r="8" fill="#1e3a8a" />
          <circle cx="92" cy="36" r="6" fill="#facc15" />
        </svg>
      );
    case 'firefighter':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="24" fill="#fee2e2" />
          <rect x="18" y="46" width="84" height="36" rx="8" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3" />
          <rect x="74" y="52" width="20" height="14" rx="3" fill="#bae6fd" />
          <rect x="26" y="38" width="42" height="8" rx="3" fill="#cbd5e1" />
          <circle cx="52" cy="36" r="5" fill="#38bdf8" />
          <circle cx="38" cy="84" r="11" fill="#1e293b" stroke="#cbd5e1" strokeWidth="3" />
          <circle cx="82" cy="84" r="11" fill="#1e293b" stroke="#cbd5e1" strokeWidth="3" />
        </svg>
      );
    case 'fisherman':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="24" fill="#cffafe" />
          <path d="M 18 76 Q 60 98 102 76 L 90 92 Q 60 104 30 92 Z" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
          <path d="M 28 32 Q 62 72 94 34" fill="none" stroke="#0284c7" strokeWidth="3" strokeDasharray="5 4" />
          <ellipse cx="62" cy="54" rx="14" ry="8" fill="#f97316" />
          <polygon points="75,54 85,47 85,61" fill="#f97316" />
        </svg>
      );
    case 'carpenter':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="24" fill="#fef9c3" />
          <line x1="34" y1="90" x2="78" y2="34" stroke="#92400e" strokeWidth="9" strokeLinecap="round" />
          <rect x="60" y="22" width="38" height="16" rx="4" transform="rotate(38 78 30)" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
        </svg>
      );
    case 'tailor':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="24" fill="#f3e8ff" />
          <rect x="20" y="76" width="80" height="18" rx="6" fill="#7e22ce" stroke="#3b0764" strokeWidth="2.5" />
          <path d="M 78 76 L 78 40 L 34 40 L 34 56" fill="none" stroke="#a855f7" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="34" y1="56" x2="34" y2="72" stroke="#475569" strokeWidth="3" />
          <circle cx="82" cy="48" r="10" fill="#fde047" stroke="#a16207" strokeWidth="2" />
        </svg>
      );
    case 'postman':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="24" fill="#ffedd5" />
          <rect x="20" y="34" width="80" height="54" rx="8" fill="#ffffff" stroke="#ea580c" strokeWidth="3.5" />
          <path d="M 20 38 L 60 66 L 100 38" fill="none" stroke="#ea580c" strokeWidth="3.5" />
          <rect x="76" y="44" width="14" height="14" rx="2" fill="#ef4444" />
        </svg>
      );
    case 'driver':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="24" fill="#ccfbf1" />
          <circle cx="60" cy="60" r="36" fill="none" stroke="#1e293b" strokeWidth="10" />
          <circle cx="60" cy="60" r="11" fill="#0d9488" stroke="#1e293b" strokeWidth="3" />
          <line x1="28" y1="60" x2="49" y2="60" stroke="#1e293b" strokeWidth="6" />
          <line x1="71" y1="60" x2="92" y2="60" stroke="#1e293b" strokeWidth="6" />
          <line x1="60" y1="71" x2="60" y2="92" stroke="#1e293b" strokeWidth="6" />
        </svg>
      );
    case 'shopkeeper':
    default:
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect width="120" height="120" rx="24" fill="#ecfccb" />
          <line x1="60" y1="26" x2="60" y2="92" stroke="#92400e" strokeWidth="5" />
          <rect x="38" y="88" width="44" height="10" rx="4" fill="#78350f" />
          <line x1="26" y1="36" x2="94" y2="36" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
          <path d="M 16 66 Q 28 80 40 66 Z" fill="#facc15" stroke="#a16207" strokeWidth="2" />
          <path d="M 80 66 Q 92 80 104 66 Z" fill="#facc15" stroke="#a16207" strokeWidth="2" />
          <line x1="28" y1="36" x2="20" y2="66" stroke="#475569" strokeWidth="2" />
          <line x1="28" y1="36" x2="36" y2="66" stroke="#475569" strokeWidth="2" />
          <line x1="92" y1="36" x2="84" y2="66" stroke="#475569" strokeWidth="2" />
          <line x1="92" y1="36" x2="100" y2="66" stroke="#475569" strokeWidth="2" />
        </svg>
      );
  }
};
