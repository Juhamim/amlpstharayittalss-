import React from 'react';
import { RealPhoto } from '../RealPhoto';

export const NavCardSvg: React.FC<{ iconKey: string; className?: string }> = ({
  iconKey,
  className = 'w-full h-32',
}) => {
  return (
    <RealPhoto
      srcKey={iconKey}
      alt={iconKey}
      className={`${className} rounded-xl overflow-hidden shadow-sm bg-slate-200`}
    />
  );
};
