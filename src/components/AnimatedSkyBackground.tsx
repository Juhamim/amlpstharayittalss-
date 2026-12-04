import React from 'react';

export const AnimatedSkyBackground: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* Subtle realistic daylight atmosphere and faint geographic contour lines */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 15%, rgba(14, 165, 233, 0.14), transparent 45%), radial-gradient(circle at 85% 80%, rgba(16, 185, 129, 0.12), transparent 50%)',
        }}
      />
      <svg className="absolute inset-0 w-full h-full opacity-[0.045]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="atlasGrid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#0f172a" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#atlasGrid)" />
      </svg>
    </div>
  );
};
