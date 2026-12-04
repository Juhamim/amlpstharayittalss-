import React, { useState } from 'react';
import { Compass, MapPin, CheckCircle2, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COMPASS_CHALLENGES, MAP_SYMBOLS, WORLD_ZOOM_STEPS } from '../data/miniGamesData';
import { ChinnuMascot } from '../components/ChinnuMascot';
import { soundEngine } from '../utils/audioEngine';
import { APP_TEXT } from '../data/translations';

export const MapAdventure: React.FC = () => {
  const { lang, t, navigate, awardStars } = useApp();
  const [zoomIndex, setZoomIndex] = useState(0);
  const [compassIdx, setCompassIdx] = useState(0);
  const [compassFeedback, setCompassFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [compassSolved, setCompassSolved] = useState<string[]>([]);

  const currentZoom = WORLD_ZOOM_STEPS[zoomIndex];
  const currentChallenge = COMPASS_CHALLENGES[compassIdx];

  const handleDirectionTap = (dir: 'N' | 'S' | 'E' | 'W') => {
    if (dir === currentChallenge.direction) {
      soundEngine.playCorrect();
      setCompassFeedback('correct');
      if (!compassSolved.includes(currentChallenge.id)) {
        const next = [...compassSolved, currentChallenge.id];
        setCompassSolved(next);
        if (next.length >= 2) {
          awardStars(3, 'map-adventure-compass', 35);
        } else {
          awardStars(1, undefined, 15);
        }
      }
    } else {
      soundEngine.playIncorrect();
      setCompassFeedback('wrong');
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="clay-card bg-gradient-to-r from-sky-400 to-blue-600 text-white p-6">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
          <Compass className="w-8 h-8" />
          <span>{lang === 'en' ? 'Map Adventure' : 'ഭൂപട സാഹസികത'}</span>
        </h1>
        <p className={`text-sky-50 font-semibold mt-1 ${lang === 'ml' ? 'font-ml' : ''}`}>
          {lang === 'en'
            ? 'Zoom from Planet Earth down to Kerala, learn Compass Directions, and read Map Symbols!'
            : 'ഭൂമിയിൽ നിന്ന് കേരളത്തിലേക്ക് യാത്ര ചെയ്യാം, ദിശകളും ഭൂപട ചിഹ്നങ്ങളും പഠിക്കാം!'}
        </p>
      </div>

      <ChinnuMascot
        mood={compassFeedback === 'correct' ? 'celebrate' : compassFeedback === 'wrong' ? 'encourage' : 'wave'}
        message={
          compassFeedback === 'correct'
            ? APP_TEXT.correctFeedback
            : compassFeedback === 'wrong'
              ? APP_TEXT.incorrectFeedback
              : {
                  en: 'Tap each zoom circle below to find where we live in the big wide world!',
                  ml: 'താഴെ കാണുന്ന ഘട്ടങ്ങളിൽ തൊട്ട് നമ്മൾ ഈ ലോകത്ത് എവിടെയാണ് താമസിക്കുന്നതെന്ന് കണ്ടെത്തൂ!',
                }
        }
      />

      {/* Zoom Explorer: Earth -> Asia -> India -> Kerala -> Districts */}
      <section className="clay-card bg-white p-5 sm:p-6 space-y-4">
        <h2 className="font-display text-xl font-extrabold text-slate-800 flex items-center gap-2">
          <MapPin className="w-6 h-6 text-rose-500" />
          <span>{lang === 'en' ? 'Where Am I? World Zoom Explorer' : 'ഞാൻ എവിടെയാണ്? ലോകം മുതൽ കേരളം വരെ'}</span>
        </h2>

        <div className="flex flex-wrap gap-2">
          {WORLD_ZOOM_STEPS.map((step, idx) => (
            <button
              key={step.id}
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setZoomIndex(idx);
                if (idx === WORLD_ZOOM_STEPS.length - 1) {
                  awardStars(2, 'map-zoom-journey', 20);
                }
              }}
              className={`clay-btn px-4 py-2 text-xs sm:text-sm font-extrabold cursor-pointer ${
                zoomIndex === idx
                  ? `bg-gradient-to-r ${step.ringColor} text-white`
                  : 'bg-sky-50 text-slate-700 hover:bg-sky-100'
              }`}
            >
              {step.scaleLabel} {step.level[lang]}
            </button>
          ))}
        </div>

        <div className={`rounded-3xl p-6 bg-gradient-to-br ${currentZoom.ringColor} text-white flex flex-col sm:flex-row items-center gap-5 shadow-inner`}>
          <div className="w-24 h-24 rounded-full bg-white/25 backdrop-blur flex items-center justify-center text-6xl shrink-0 animate-float-slow">
            {currentZoom.scaleLabel}
          </div>
          <div className="space-y-1.5 text-center sm:text-left">
            <div className="text-xs font-black uppercase tracking-wider text-white/90">
              {currentZoom.level[lang]}
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold">{currentZoom.name[lang]}</h3>
            <p className={`text-sm sm:text-base font-bold text-white/95 ${lang === 'ml' ? 'font-ml' : ''}`}>
              {currentZoom.fact[lang]}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Compass Rose Challenge */}
      <section className="clay-card bg-white p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>
              {lang === 'en'
                ? `Compass Challenge (${compassSolved.length}/${COMPASS_CHALLENGES.length} solved)`
                : `ദിശാ പരീക്ഷണം (${compassSolved.length}/${COMPASS_CHALLENGES.length})`}
            </span>
          </div>
          <h2 className="font-display text-xl font-extrabold text-slate-800">
            {currentChallenge.prompt[lang]}
          </h2>

          {compassFeedback === 'correct' && (
            <div className="p-3 rounded-2xl bg-emerald-100 border-2 border-emerald-400 text-emerald-900 font-bold text-sm">
              🌟 {currentChallenge.explanation[lang]}
            </div>
          )}
          {compassFeedback === 'wrong' && (
            <div className="p-3 rounded-2xl bg-rose-50 border-2 border-rose-300 text-rose-800 font-bold text-sm">
              {t(APP_TEXT.incorrectFeedback)}
            </div>
          )}

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setCompassFeedback(null);
                setCompassIdx((i) => (i + 1) % COMPASS_CHALLENGES.length);
              }}
              className="clay-btn bg-sky-500 text-white px-4 py-2 text-xs font-extrabold cursor-pointer"
            >
              {lang === 'en' ? 'Next Compass Question →' : 'അടുത്ത ചോദ്യം →'}
            </button>
          </div>
        </div>

        {/* Interactive Clickable N/S/E/W Compass */}
        <div className="flex flex-col items-center justify-center">
          <div className="grid grid-cols-3 gap-2 w-60 h-60 items-center justify-items-center bg-sky-50 rounded-full p-4 border-4 border-sky-200 shadow-inner">
            <div />
            <button
              type="button"
              onClick={() => handleDirectionTap('N')}
              className="clay-btn w-16 h-16 bg-rose-500 text-white font-black flex flex-col items-center justify-center cursor-pointer"
            >
              <span className="text-lg">{lang === 'ml' ? 'വ' : 'N'}</span>
              <span className="text-[10px]">{lang === 'en' ? 'North' : 'വടക്ക്'}</span>
            </button>
            <div />

            <button
              type="button"
              onClick={() => handleDirectionTap('W')}
              className="clay-btn w-16 h-16 bg-amber-400 text-amber-950 font-black flex flex-col items-center justify-center cursor-pointer"
            >
              <span className="text-lg">{lang === 'ml' ? 'പ' : 'W'}</span>
              <span className="text-[10px]">{lang === 'en' ? 'West' : 'പടിഞ്ഞാറ്'}</span>
            </button>
            <div className="w-12 h-12 rounded-full bg-white border-4 border-sky-300 flex items-center justify-center text-2xl shadow">
              🧭
            </div>
            <button
              type="button"
              onClick={() => handleDirectionTap('E')}
              className="clay-btn w-16 h-16 bg-emerald-500 text-white font-black flex flex-col items-center justify-center cursor-pointer"
            >
              <span className="text-lg">{lang === 'ml' ? 'കി' : 'E'}</span>
              <span className="text-[10px]">{lang === 'en' ? 'East' : 'കിഴക്ക്'}</span>
            </button>

            <div />
            <button
              type="button"
              onClick={() => handleDirectionTap('S')}
              className="clay-btn w-16 h-16 bg-sky-500 text-white font-black flex flex-col items-center justify-center cursor-pointer"
            >
              <span className="text-lg">{lang === 'ml' ? 'തെ' : 'S'}</span>
              <span className="text-[10px]">{lang === 'en' ? 'South' : 'തെക്ക്'}</span>
            </button>
            <div />
          </div>
        </div>
      </section>

      {/* Map Symbols Legend */}
      <section className="clay-card bg-white p-5 sm:p-6 space-y-4">
        <h2 className="font-display text-xl font-extrabold text-slate-800">
          {lang === 'en' ? 'Map Symbols & Legend Guide' : 'ഭൂപടത്തിലെ ചിഹ്നങ്ങളും നിറങ്ങളും'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {MAP_SYMBOLS.map((sym) => (
            <div
              key={sym.id}
              className="rounded-2xl border-2 border-sky-100 bg-sky-50/70 p-3.5 flex items-center gap-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-white shadow flex items-center justify-center text-2xl shrink-0">
                {sym.symbol}
              </div>
              <div>
                <div className="font-extrabold text-slate-800 text-sm">{sym.name[lang]}</div>
                <div className={`text-xs text-slate-600 font-semibold ${lang === 'ml' ? 'font-ml' : ''}`}>
                  {sym.desc[lang]}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => navigate('kerala-explorer')}
            className="clay-btn bg-emerald-500 text-white px-5 py-2.5 text-sm font-extrabold cursor-pointer flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{lang === 'en' ? 'Open Kerala Map Explorer' : 'കേരള ഭൂപടം കാണാം'}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('incredible-india')}
            className="clay-btn bg-orange-500 text-white px-5 py-2.5 text-sm font-extrabold cursor-pointer"
          >
            {lang === 'en' ? 'Open India Map Explorer' : 'ഇന്ത്യ ഭൂപടം കാണാം'}
          </button>
          <button
            type="button"
            onClick={() => navigate('mini-games')}
            className="clay-btn bg-purple-500 text-white px-5 py-2.5 text-sm font-extrabold cursor-pointer"
          >
            {lang === 'en' ? 'Play Map Puzzle & District Finder' : 'മാപ്പ് പസിലും ജില്ലാ കണ്ടെത്തലും കളിക്കാം'}
          </button>
        </div>
      </section>
    </div>
  );
};
