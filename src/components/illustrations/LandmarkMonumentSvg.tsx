import React from 'react';
import { RealPhoto } from '../RealPhoto';

export const KeralaLandmarkSvg: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-full h-44',
}) => {
  const validKeys = [
    'bekal-fort',
    'theyyam-fort',
    'wayanad-forest',
    'kozhikode-beach',
    'malappuram-nilambur',
    'palakkad-fort',
    'thrissur-pooram',
    'kochi-metro',
    'munnar-tea',
    'kottayam-books',
    'alappuzha-houseboat',
    'pathanamthitta-river',
    'kollam-ashtamudi',
    'kovalam-beach',
  ];
  const key = validKeys.includes(id) ? id : 'alappuzha-houseboat';

  return (
    <RealPhoto
      srcKey={key}
      alt={id}
      className={`${className} rounded-2xl overflow-hidden shadow-md bg-slate-200`}
    />
  );
};

export const IndiaIllustrationSvg: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-full h-40',
}) => {
  return (
    <RealPhoto
      srcKey={id}
      alt={id}
      className={`${className} rounded-2xl overflow-hidden shadow-md bg-slate-200`}
    />
  );
};
