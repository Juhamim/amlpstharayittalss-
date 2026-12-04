import React from 'react';
import { RealPhoto } from '../RealPhoto';

export const HelperSvg: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-28 h-28',
}) => {
  return (
    <RealPhoto
      srcKey={`helper-${id}`}
      alt={id}
      className={`${className} rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-slate-200`}
      imgClassName="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
    />
  );
};

export const ToolSvg: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-20 h-20',
}) => {
  return (
    <RealPhoto
      srcKey={`tool-${id}`}
      alt={`${id} tool`}
      className={`${className} rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-slate-100`}
    />
  );
};
