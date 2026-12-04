import React from 'react';
import { RealPhoto } from '../RealPhoto';

export const FestivalSvg: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-full h-36',
}) => {
  return (
    <RealPhoto
      srcKey={`fest-${id}`}
      alt={id}
      className={`${className} rounded-2xl overflow-hidden shadow-md bg-slate-200`}
    />
  );
};

export const VehicleSvg: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-24 h-20',
}) => {
  return (
    <RealPhoto
      srcKey={`vehicle-${id}`}
      alt={id}
      className={`${className} rounded-xl overflow-hidden shadow-sm border border-slate-200 bg-slate-100`}
    />
  );
};

export const AnimalSvg: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-20 h-20',
}) => {
  return (
    <RealPhoto
      srcKey={`animal-${id}`}
      alt={id}
      className={`${className} rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-slate-100`}
    />
  );
};

export const HistoryArtifactSvg: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-20 h-20',
}) => {
  return (
    <RealPhoto
      srcKey={id}
      alt={id}
      className={`${className} rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-slate-100`}
    />
  );
};

export const BadgeSvg: React.FC<{ iconKey: string; unlocked: boolean; className?: string }> = ({
  iconKey,
  unlocked,
  className = 'w-24 h-24',
}) => {
  const photoMap: Record<string, string> = {
    'little-explorer': 'nav-map',
    'map-master': 'nav-map',
    'heritage-hero': 'museum',
    'kerala-champion': 'alappuzha-houseboat',
    'india-star': 'taj-mahal',
    'nature-guardian': 'forest-mountain',
    'quiz-genius': 'nav-quiz',
    'super-social-scientist': 'nav-trophy',
  };
  const key = photoMap[iconKey] || 'nav-trophy';

  return (
    <div
      className={`${className} relative rounded-full p-1.5 shadow-lg ${
        unlocked
          ? 'bg-gradient-to-br from-amber-300 via-yellow-500 to-amber-700 ring-4 ring-amber-200'
          : 'bg-slate-300 grayscale opacity-55'
      }`}
    >
      <RealPhoto
        srcKey={key}
        alt={iconKey}
        className="w-full h-full rounded-full overflow-hidden border-2 border-white bg-slate-200"
      />
      {unlocked && (
        <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-emerald-600 text-white text-xs font-black flex items-center justify-center border-2 border-white shadow">
          ✓
        </span>
      )}
    </div>
  );
};
