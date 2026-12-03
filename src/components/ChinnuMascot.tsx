import React from 'react';
import { Volume2, Lightbulb } from 'lucide-react';
import { BilingualText, ChinnuMood } from '../types';
import { useApp } from '../context/AppContext';
import { APP_TEXT } from '../data/translations';
import { soundEngine } from '../utils/audioEngine';
import { ChinnuSvg } from './illustrations/ChinnuSvg';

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

  return (
    <div
      className={`clay-card bg-gradient-to-r from-yellow-50 via-white to-sky-50 ${
        compact ? 'p-3 sm:p-4' : 'p-4 sm:p-5'
      } flex flex-col sm:flex-row items-center gap-3 sm:gap-5`}
    >
      <div className="shrink-0 animate-float-slow">
        <ChinnuSvg mood={mood} className={compact ? 'w-20 h-20 sm:w-24 sm:h-24' : 'w-24 h-24 sm:w-28 sm:h-28'} />
      </div>

      <div className="flex-1 text-center sm:text-left">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1.5">
          <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-amber-300 text-amber-950 font-extrabold text-xs">
            🧭 {t(APP_TEXT.chinnuName)}
          </span>
          <button
            type="button"
            onClick={() => soundEngine.speakText(activeText, lang)}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-100 hover:bg-sky-200 text-sky-900 font-bold text-xs cursor-pointer transition"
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
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-lime-100 hover:bg-lime-200 text-lime-900 font-bold text-xs cursor-pointer transition"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              <span>{t(APP_TEXT.hintBtn)}</span>
            </button>
          )}
        </div>
        <p
          className={`text-slate-800 font-bold leading-relaxed ${
            lang === 'ml' ? 'font-ml text-sm sm:text-base' : 'text-sm sm:text-base'
          }`}
        >
          {activeText}
        </p>
      </div>
    </div>
  );
};
