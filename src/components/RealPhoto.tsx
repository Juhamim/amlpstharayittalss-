import React, { useState } from 'react';

interface RealPhotoProps {
  srcKey: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

export const RealPhoto: React.FC<RealPhotoProps> = ({
  srcKey,
  alt,
  className = 'w-full h-44 rounded-2xl overflow-hidden bg-slate-200',
  imgClassName = 'w-full h-full object-cover transition-transform duration-500 hover:scale-105',
}) => {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div className={`${className} flex items-center justify-center bg-gradient-to-br from-slate-200 to-slate-300 text-slate-600 text-xs font-bold p-3 text-center`}>
        {alt}
      </div>
    );
  }

  return (
    <div className={className}>
      <img
        src={`./images/${srcKey}.jpg`}
        alt={alt}
        loading="lazy"
        onError={() => setErrored(true)}
        className={imgClassName}
      />
    </div>
  );
};
