import React from 'react';
import { Volume2, Lightbulb } from 'lucide-react';
import { BilingualText, ChinnuMood } from '../types';
import { useApp } from '../context/AppContext';
import { APP_TEXT } from '../data/translations';
import { soundEngine } from '../utils/audioEngine';
import { RealPhoto } from './RealPhoto';

interface ChinnuMascotProps {
  mood?: ChinnuMood;
  message: BilingualText;
  hint?: BilingualText;
  onHintRequest?: () => void;
  compact?: boolean;
}

export const ChinnuMascot: React.FC<ChinnuMascotProps> = ({
  mood = 'wave',
  message,
  hint,
  onHintRequest,
  compact = false,
}) => {
  const { lang, t } = useApp();
  const [showHint, setShowHint] = React.useState(false);

  const activeText = showHint && hint ? hint[lang] : message[lang];

  const ringColor =
    mood === 'celebrate'
      ? 'ring-emerald-400'
      : mood === 'encourage'
        ? 'ring-amber-400'
        : mood === 'think'
          ? 'ring-indigo-400'
          : 'ring-sky-400';

  return (
    <div
      className={`clay-card bg-white/95 backdrop-blur-sm ${
        compact ? 'p-3 sm:p-4' : 'p-4 sm:p-5'
      } flex flex-col sm:flex-row items-center gap-3.5 sm:gap-5 border border-slate-200`}
    >
      <div className="shrink-0">
        <RealPhoto
          srcKey={mood === 'boat' ? 'alappuzha-houseboat' : 'guide-explorer'}
          alt={t(APP_TEXT.chinnuName)}
          className={`${
            compact ? 'w-16 h-16 sm:w-20 sm:h-20' : 'w-20 h-20 sm:w-24 sm:h-24'
          } rounded-full overflow-hidden ring-4 ${ringColor} shadow-md bg-slate-200`}
          imgClassName="w-full h-full object-cover object-top"
        />
      </div>

      <div className="flex-1 text-center sm:text-left">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-950 font-extrabold text-xs">
            🧭 {t(APP_TEXT.chinnuName)}
          </span>
          <button
            type="button"
            onClick={() => soundEngine.speakText(activeText, lang)}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-900 font-bold text-xs cursor-pointer transition"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{t(APP_TEXT.voiceRead)}</span>
          </button>
          {(hint || onHintRequest) && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                if (onHintRequest) onHintRequest();
                if (hint) setShowHint((v) => !v);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-bold text-xs cursor-pointer transition"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              <span>{t(APP_TEXT.hintBtn)}</span>
            </button>
          )}
        </div>
        <p
          className={`text-slate-700 font-semibold leading-relaxed ${
            lang === 'ml' ? 'font-ml text-sm sm:text-base' : 'text-sm sm:text-base'
          }`}
        >
          {activeText}
        </p>
      </div>
    </div>
  );
};
