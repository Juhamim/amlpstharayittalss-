import React, { useState } from 'react';
import { Volume2, Sparkles, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  INDIA_GEO_FEATURES,
  INDIA_MONUMENTS,
  INDIA_NEIGHBORS,
  IndiaGeoFeature,
  NATIONAL_SYMBOLS,
} from '../data/indiaData';
import { IndiaSvgMap } from '../components/IndiaSvgMap';
import { IndiaIllustrationSvg } from '../components/illustrations/LandmarkMonumentSvg';
import { ChinnuMascot } from '../components/ChinnuMascot';
import { soundEngine } from '../utils/audioEngine';
import { APP_TEXT } from '../data/translations';

export const IndiaExplorer: React.FC = () => {
  const { lang, t, awardStars } = useApp();
  const [tab, setTab] = useState<'map' | 'symbols' | 'monuments' | 'guess'>('map');
  const [selectedGeo, setSelectedGeo] = useState<IndiaGeoFeature>(INDIA_GEO_FEATURES[0]);

  // Guess the Monument activity state
  const [guessIdx, setGuessIdx] = useState(0);
  const [guessChoice, setGuessChoice] = useState<number | null>(null);
  const [guessScore, setGuessScore] = useState(0);

  const targetMonument = INDIA_MONUMENTS[guessIdx];
  const guessOptions = React.useMemo(() => {
    const others = INDIA_MONUMENTS.filter((m) => m.id !== targetMonument.id).slice(0, 3);
    const all = [targetMonument, ...others];
    // Deterministic shuffle per index so options don't jump on re-render
    return all.sort((a, b) => ((a.id.charCodeAt(0) + guessIdx) % 7) - ((b.id.charCodeAt(0) + guessIdx) % 7));
  }, [guessIdx, targetMonument]);

  const handleSelectGeo = (feat: IndiaGeoFeature) => {
    soundEngine.playDistrictClick(feat.category === 'coast' || feat.category === 'river');
    setSelectedGeo(feat);
    awardStars(1, `india-geo-${feat.id}`, 10);
  };

  const handleGuessAnswer = (optionIdx: number) => {
    if (guessChoice !== null) return;
    setGuessChoice(optionIdx);
    const chosen = guessOptions[optionIdx];
    if (chosen.id === targetMonument.id) {
      soundEngine.playCorrect();
      const nextScore = guessScore + 1;
      setGuessScore(nextScore);
      awardStars(2, `india-guess-${targetMonument.id}`, 20);
      if (nextScore >= 3) {
        awardStars(3, 'india-monument-guess', 35);
      }
    } else {
      soundEngine.playIncorrect();
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="clay-card bg-gradient-to-r from-orange-400 via-amber-500 to-green-500 text-white p-6">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold">
          🇮🇳 {lang === 'en' ? 'Incredible India – നമ്മുടെ ഇന്ത്യ' : 'നമ്മുടെ ഇന്ത്യ – Incredible India'}
        </h1>
        <p className={`text-amber-50 font-semibold mt-1 ${lang === 'ml' ? 'font-ml' : ''}`}>
          {lang === 'en'
            ? 'Discover India’s map, capital, rivers, neighbors, National Symbols, and famous Monuments!'
            : 'ഇന്ത്യയുടെ ഭൂപടം, തലസ്ഥാനം, നദികൾ, അയൽരാജ്യങ്ങൾ, ദേശീയ ചിഹ്നങ്ങൾ, സ്മാരകങ്ങൾ എന്നിവ അറിയാം!'}
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          {[
            { id: 'map', label: { en: '🗺️ Interactive India Map', ml: '🗺️ ഇന്ത്യൻ ഭൂപടം' } },
            { id: 'symbols', label: { en: '🦚 National Symbols (6)', ml: '🦚 ദേശീയ ചിഹ്നങ്ങൾ' } },
            { id: 'monuments', label: { en: '🕌 Monuments Gallery (8)', ml: '🕌 പ്രശസ്ത സ്മാരകങ്ങൾ' } },
            { id: 'guess', label: { en: '🔍 Guess the Monument!', ml: '🔍 സ്മാരകം തിരിച്ചറിയാം!' } },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setTab(btn.id as typeof tab);
                if (btn.id === 'symbols') {
                  awardStars(2, 'india-symbols-explored', 20);
                }
              }}
              className={`clay-btn px-4 py-2 text-xs sm:text-sm font-extrabold cursor-pointer ${
                tab === btn.id ? 'bg-white text-orange-900' : 'bg-white/25 text-white hover:bg-white/35'
              }`}
            >
              {btn.label[lang]}
            </button>
          ))}
        </div>
      </div>

      <ChinnuMascot
        mood={tab === 'guess' && guessChoice !== null ? (guessOptions[guessChoice]?.id === targetMonument.id ? 'celebrate' : 'encourage') : 'wave'}
        message={
          tab === 'map'
            ? {
                en: 'Tap any colored star or circle on India’s map to explore mountains, rivers, deserts & islands!',
                ml: 'ഇന്ത്യൻ ഭൂപടത്തിലെ നിറമുള്ള ബിന്ദുക്കളിൽ തൊട്ട് ഹിമാലയം, മരുഭൂമി, നദികൾ എന്നിവ കാണൂ!',
              }
            : tab === 'symbols'
              ? {
                  en: 'Every proud country has National Symbols! Tap the Anthem card to hear a musical tune!',
                  ml: 'നമ്മുടെ രാജ്യത്തിന്റെ അഭിമാനമായ ദേശീയ ചിഹ്നങ്ങളെല്ലാം കണ്ടുനോക്കൂ!',
                }
              : tab === 'monuments'
                ? {
                    en: 'From white marble Taj Mahal to stone chariot Konark Sun Temple — India’s heritage shines!',
                    ml: 'താജ്മഹൽ മുതൽ കൊണാർക്ക് സൂര്യക്ഷേത്രം വരെയുള്ള ഇന്ത്യയിലെ മനോഹര സ്മാരകങ്ങൾ കാണൂ!',
                  }
                : {
                    en: 'Look closely at the picture clue and pick the matching Indian monument!',
                    ml: 'ചിത്രവും സൂചനയും നോക്കി ശരിയായ സ്മാരകം തിരഞ്ഞെടുക്കൂ!',
                  }
        }
      />

      {/* TAB 1: MAP */}
      {tab === 'map' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 clay-card bg-white p-4">
            <IndiaSvgMap
              lang={lang}
              selectedFeatureId={selectedGeo.id}
              onSelectFeature={handleSelectGeo}
            />
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="clay-card bg-white p-5 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-900 font-extrabold text-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'Selected India Region' : 'തിരഞ്ഞെടുത്ത പ്രദേശം'}</span>
              </div>
              <h2 className="font-display text-2xl font-extrabold text-slate-800">{selectedGeo.title[lang]}</h2>
              <p className={`text-slate-700 font-bold text-sm sm:text-base ${lang === 'ml' ? 'font-ml' : ''}`}>
                {selectedGeo.fact[lang]}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {INDIA_GEO_FEATURES.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => handleSelectGeo(f)}
                    className={`px-3 py-1.5 rounded-full text-xs font-extrabold cursor-pointer transition border ${
                      selectedGeo.id === f.id
                        ? 'bg-orange-500 text-white border-orange-600'
                        : 'bg-amber-50 text-slate-700 border-amber-200 hover:bg-amber-100'
                    }`}
                  >
                    {f.title[lang]}
                  </button>
                ))}
              </div>
            </div>

            <div className="clay-card bg-white p-5 space-y-3">
              <h3 className="font-display text-lg font-extrabold text-slate-800">
                🤝 {lang === 'en' ? 'India’s Neighbouring Countries' : 'ഇന്ത്യയുടെ അയൽരാജ്യങ്ങൾ'}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {INDIA_NEIGHBORS.map((nb) => (
                  <div key={nb.name.en} className="rounded-2xl bg-sky-50 border border-sky-200 p-2.5 text-center">
                    <div className="font-extrabold text-slate-800 text-xs sm:text-sm">{nb.name[lang]}</div>
                    <div className="text-[11px] font-bold text-sky-700">{nb.direction[lang]}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: NATIONAL SYMBOLS */}
      {tab === 'symbols' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {NATIONAL_SYMBOLS.map((sym) => (
            <div key={sym.id} className="clay-card bg-white p-4 flex flex-col gap-3">
              <IndiaIllustrationSvg id={sym.illustrationId} className="w-full h-40" />
              <div className="space-y-1 flex-1">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[11px]">
                  {sym.symbolType[lang]}
                </span>
                <h2 className="font-display text-xl font-extrabold text-slate-800">{sym.title[lang]}</h2>
                <p className={`text-xs sm:text-sm font-semibold text-slate-600 ${lang === 'ml' ? 'font-ml' : ''}`}>
                  {sym.fact[lang]}
                </p>
              </div>
              {sym.id === 'anthem' && (
                <button
                  type="button"
                  onClick={() => soundEngine.playInstrument('flute')}
                  className="clay-btn bg-indigo-500 text-white px-4 py-2 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Play Gentle Flute Melody' : 'മധുരസംഗീതം കേൾക്കാം'}</span>
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: MONUMENTS GALLERY */}
      {tab === 'monuments' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INDIA_MONUMENTS.map((mon) => (
            <div key={mon.id} className="clay-card bg-white p-4 space-y-2.5">
              <IndiaIllustrationSvg id={mon.illustrationId} className="w-full h-36" />
              <div className="text-[11px] font-black text-orange-600 uppercase">{mon.city[lang]}</div>
              <h2 className="font-display text-lg font-extrabold text-slate-800">{mon.name[lang]}</h2>
              <p className={`text-xs font-semibold text-slate-600 leading-relaxed ${lang === 'ml' ? 'font-ml' : ''}`}>
                {mon.description[lang]}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: GUESS THE MONUMENT ACTIVITY */}
      {tab === 'guess' && (
        <div className="clay-card bg-white p-5 sm:p-7 max-w-3xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-900 font-extrabold text-xs">
              {lang === 'en' ? `Mystery ${guessIdx + 1} of ${INDIA_MONUMENTS.length}` : `ചോദ്യം ${guessIdx + 1} / ${INDIA_MONUMENTS.length}`}
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs">
              ⭐ {lang === 'en' ? `Score: ${guessScore}` : `സ്കോർ: ${guessScore}`}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="rounded-3xl bg-sky-50 p-3 border-2 border-sky-100">
              <IndiaIllustrationSvg id={targetMonument.illustrationId} className="w-full h-52" />
            </div>

            <div className="space-y-3">
              <div className="text-xs font-black uppercase text-sky-700">
                {lang === 'en' ? 'Clue:' : 'സൂചന:'}
              </div>
              <p className={`font-bold text-slate-800 text-base ${lang === 'ml' ? 'font-ml' : ''}`}>
                {targetMonument.clue[lang]}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {guessOptions.map((opt, idx) => {
                  const isCorrect = opt.id === targetMonument.id;
                  const isPicked = guessChoice === idx;
                  let btnClass = 'bg-sky-50 hover:bg-sky-100 text-slate-800 border-sky-200';
                  if (guessChoice !== null) {
                    if (isCorrect) btnClass = 'bg-emerald-500 text-white border-emerald-600';
                    else if (isPicked) btnClass = 'bg-rose-400 text-white border-rose-500';
                    else btnClass = 'bg-slate-100 text-slate-400 border-slate-200';
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleGuessAnswer(idx)}
                      className={`rounded-2xl border-2 p-2.5 text-left transition cursor-pointer flex items-center gap-2.5 ${btnClass}`}
                    >
                      <IndiaIllustrationSvg id={opt.illustrationId} className="w-12 h-10 shrink-0 rounded-lg" />
                      <div>
                        <div className="font-extrabold text-xs sm:text-sm leading-tight">{opt.name[lang]}</div>
                        <div className="text-[10px] opacity-80 font-bold">{opt.city[lang]}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {guessChoice !== null && (
            <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-200 flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm font-bold text-slate-800">
                {guessOptions[guessChoice]?.id === targetMonument.id
                  ? t(APP_TEXT.correctFeedback)
                  : `${t(APP_TEXT.incorrectFeedback)} — ${targetMonument.name[lang]}`}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setGuessChoice(null);
                    setGuessIdx((i) => (i + 1) % INDIA_MONUMENTS.length);
                  }}
                  className="clay-btn bg-orange-500 text-white px-4 py-2 text-xs font-extrabold cursor-pointer"
                >
                  {lang === 'en' ? 'Next Monument →' : 'അടുത്ത സ്മാരകം →'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setGuessChoice(null);
                    setGuessIdx(0);
                    setGuessScore(0);
                  }}
                  className="clay-btn bg-slate-200 text-slate-800 px-3 py-2 text-xs font-extrabold cursor-pointer flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t(APP_TEXT.restartBtn)}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
