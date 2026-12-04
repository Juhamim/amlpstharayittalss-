import React from 'react';
import { RealPhoto } from '../RealPhoto';

export const HeroBannerSvg: React.FC<{ className?: string }> = ({ className = 'w-full h-full' }) => {
  return (
    <RealPhoto
      srcKey="hero-banner"
      alt="കേരളത്തിന്റെയും ഇന്ത്യയുടെയും പ്രകൃതിഭംഗി"
      className={className}
      imgClassName="w-full h-full object-cover"
    />
  );
};
