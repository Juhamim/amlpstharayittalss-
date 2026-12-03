import React from 'react';

export const NavCardSvg: React.FC<{ iconKey: string; className?: string }> = ({
  iconKey,
  className = 'w-16 h-16',
}) => {
  switch (iconKey) {
    case 'map-adventure':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="34" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
          <path d="M 22 30 Q 38 18 52 28 Q 46 44 58 52 Q 36 60 22 44 Z" fill="#4ade80" />
          <circle cx="56" cy="24" r="14" fill="#fef08a" stroke="#ca8a04" strokeWidth="2.5" />
          <polygon points="56,14 60,24 56,34 52,24" fill="#ef4444" />
        </svg>
      );
    case 'india':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="6" y="10" width="68" height="60" rx="16" fill="#fff7ed" stroke="#ea580c" strokeWidth="3" />
          <rect x="18" y="20" width="44" height="10" fill="#f97316" />
          <rect x="18" y="30" width="44" height="10" fill="#ffffff" />
          <rect x="18" y="40" width="44" height="10" fill="#16a34a" />
          <circle cx="40" cy="35" r="4" fill="none" stroke="#1d4ed8" strokeWidth="1.5" />
          <path d="M 24 62 Q 40 48 56 62 Z" fill="#fef3c7" stroke="#94a3b8" strokeWidth="1.5" />
        </svg>
      );
    case 'kerala':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="6" y="10" width="68" height="60" rx="16" fill="#dcfce7" stroke="#16a34a" strokeWidth="3" />
          <path d="M 10 52 L 70 52 L 70 64 Q 40 70 10 64 Z" fill="#0ea5e9" />
          <path d="M 24 50 Q 42 56 60 50 L 54 58 L 30 58 Z" fill="#92400e" />
          <path d="M 32 50 Q 42 36 52 50 Z" fill="#facc15" />
          <path d="M 20 52 Q 16 32 22 20" fill="none" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
          <path d="M 22 20 Q 10 16 8 26 Q 16 24 22 20 Z" fill="#15803d" />
          <path d="M 22 20 Q 34 14 36 24 Q 28 24 22 20 Z" fill="#22c55e" />
        </svg>
      );
    case 'history':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="6" y="10" width="68" height="60" rx="16" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
          <polygon points="16,32 40,18 64,32" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
          <rect x="22" y="34" width="8" height="22" fill="#fde68a" stroke="#92400e" strokeWidth="1.5" />
          <rect x="36" y="34" width="8" height="22" fill="#fde68a" stroke="#92400e" strokeWidth="1.5" />
          <rect x="50" y="34" width="8" height="22" fill="#fde68a" stroke="#92400e" strokeWidth="1.5" />
          <rect x="16" y="56" width="48" height="7" rx="2" fill="#b45309" />
        </svg>
      );
    case 'helpers':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="6" y="10" width="68" height="60" rx="16" fill="#ffe4e6" stroke="#e11d48" strokeWidth="3" />
          <circle cx="40" cy="34" r="14" fill="#efba90" stroke="#9a5b32" strokeWidth="2" />
          <path d="M 24 28 Q 40 12 56 28 Z" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2" />
          <path d="M 22 64 Q 24 48 40 48 Q 56 48 58 64 Z" fill="#38bdf8" stroke="#0369a1" strokeWidth="2" />
          <circle cx="35" cy="34" r="2" fill="#0f172a" />
          <circle cx="45" cy="34" r="2" fill="#0f172a" />
        </svg>
      );
    case 'nature':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="6" y="10" width="68" height="60" rx="16" fill="#ecfccb" stroke="#65a30d" strokeWidth="3" />
          <circle cx="58" cy="24" r="8" fill="#facc15" />
          <rect x="36" y="42" width="8" height="20" fill="#78350f" />
          <circle cx="40" cy="34" r="18" fill="#22c55e" />
          <circle cx="28" cy="38" r="12" fill="#16a34a" />
          <circle cx="52" cy="38" r="12" fill="#4ade80" />
        </svg>
      );
    case 'transport':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="6" y="10" width="68" height="60" rx="16" fill="#cffafe" stroke="#0891b2" strokeWidth="3" />
          <rect x="16" y="36" width="48" height="20" rx="6" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2" />
          <rect x="22" y="40" width="12" height="8" rx="2" fill="#e0f2fe" />
          <rect x="38" y="40" width="12" height="8" rx="2" fill="#e0f2fe" />
          <circle cx="26" cy="58" r="5" fill="#1e293b" />
          <circle cx="54" cy="58" r="5" fill="#1e293b" />
          <path d="M 28 24 L 54 20 L 44 28 Z" fill="#0284c7" />
        </svg>
      );
    case 'festivals':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="6" y="10" width="68" height="60" rx="16" fill="#f3e8ff" stroke="#9333ea" strokeWidth="3" />
          <circle cx="40" cy="40" r="18" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
          <circle cx="40" cy="40" r="12" fill="#f97316" />
          <circle cx="40" cy="40" r="6" fill="#ec4899" />
          <circle cx="20" cy="22" r="4" fill="#ef4444" />
          <circle cx="60" cy="22" r="4" fill="#38bdf8" />
          <circle cx="20" cy="58" r="4" fill="#22c55e" />
          <circle cx="60" cy="58" r="4" fill="#a855f7" />
        </svg>
      );
    case 'quiz':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="6" y="10" width="68" height="60" rx="16" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="3" />
          <circle cx="40" cy="36" r="18" fill="#facc15" stroke="#a16207" strokeWidth="2.5" />
          <text x="40" y="45" textAnchor="middle" fill="#7c2d12" fontSize="26" fontWeight="bold">?</text>
          <rect x="33" y="54" width="14" height="8" rx="3" fill="#94a3b8" />
        </svg>
      );
    case 'games':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="6" y="10" width="68" height="60" rx="16" fill="#fae8ff" stroke="#c026d3" strokeWidth="3" />
          <rect x="18" y="28" width="44" height="24" rx="12" fill="#ec4899" stroke="#831843" strokeWidth="2.5" />
          <line x1="28" y1="35" x2="28" y2="45" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          <line x1="23" y1="40" x2="33" y2="40" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          <circle cx="48" cy="37" r="3" fill="#fde047" />
          <circle cx="54" cy="43" r="3" fill="#38bdf8" />
        </svg>
      );
    case 'achievements':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="6" y="10" width="68" height="60" rx="16" fill="#fef9c3" stroke="#eab308" strokeWidth="3" />
          <path d="M 26 22 L 54 22 L 49 44 Q 40 52 31 44 Z" fill="#facc15" stroke="#a16207" strokeWidth="2.5" />
          <rect x="36" y="48" width="8" height="8" fill="#ca8a04" />
          <rect x="28" y="56" width="24" height="6" rx="2" fill="#92400e" />
        </svg>
      );
    case 'photo-booth':
    default:
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="6" y="10" width="68" height="60" rx="16" fill="#fce7f3" stroke="#db2777" strokeWidth="3" />
          <rect x="18" y="28" width="44" height="30" rx="8" fill="#a855f7" stroke="#581c87" strokeWidth="2.5" />
          <rect x="30" y="21" width="20" height="7" rx="3" fill="#c084fc" />
          <circle cx="40" cy="43" r="10" fill="#bae6fd" stroke="#ffffff" strokeWidth="2.5" />
          <circle cx="54" cy="34" r="3" fill="#fde047" />
        </svg>
      );
  }
};
