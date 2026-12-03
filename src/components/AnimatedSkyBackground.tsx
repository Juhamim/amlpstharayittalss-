import React from 'react';

export const AnimatedSkyBackground: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* Floating Clouds */}
      <div className="animate-cloud-slow absolute top-14 left-6 opacity-75">
        <div className="w-28 h-10 bg-white rounded-full shadow-sm relative">
          <div className="w-14 h-14 bg-white rounded-full absolute -top-6 left-4" />
          <div className="w-12 h-12 bg-white rounded-full absolute -top-4 right-4" />
        </div>
      </div>

      <div className="animate-cloud-slow absolute top-28 right-12 opacity-65" style={{ animationDelay: '4s' }}>
        <div className="w-36 h-12 bg-white rounded-full shadow-sm relative">
          <div className="w-16 h-16 bg-white rounded-full absolute -top-7 left-5" />
          <div className="w-12 h-12 bg-white rounded-full absolute -top-5 right-6" />
        </div>
      </div>

      {/* Gliding Cartoon Bird */}
      <div className="animate-bird absolute top-20 left-0 text-sky-700/70">
        <svg width="42" height="22" viewBox="0 0 42 22">
          <path d="M2 16 Q 11 4 21 14 Q 31 4 40 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>

      {/* Floating Butterflies */}
      <div className="animate-butterfly absolute top-1/3 left-4 opacity-50">
        <svg width="28" height="24" viewBox="0 0 32 28">
          <ellipse cx="9" cy="10" rx="8" ry="6" fill="#ec4899" />
          <ellipse cx="23" cy="10" rx="8" ry="6" fill="#ec4899" />
          <rect x="14" y="5" width="4" height="16" rx="2" fill="#334155" />
        </svg>
      </div>

      <div className="animate-butterfly absolute top-2/3 right-8 opacity-50" style={{ animationDelay: '2.5s' }}>
        <svg width="26" height="22" viewBox="0 0 32 28">
          <ellipse cx="9" cy="10" rx="8" ry="6" fill="#f59e0b" />
          <ellipse cx="23" cy="10" rx="8" ry="6" fill="#f59e0b" />
          <rect x="14" y="5" width="4" height="16" rx="2" fill="#334155" />
        </svg>
      </div>

      {/* Twinkling Corner Stars */}
      <div className="animate-twinkle absolute top-36 left-1/4 text-amber-400/70 text-xl">✦</div>
      <div className="animate-twinkle absolute bottom-24 right-1/4 text-yellow-400/80 text-2xl" style={{ animationDelay: '1.2s' }}>
        ★
      </div>
    </div>
  );
};
