import React, { useState } from 'react';
import { Volume2, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  CULTURAL_ART_FORMS,
  FESTIVALS,
  TRADITIONAL_INSTRUMENTS,
} from '../data/festivalsData';
import { FestivalSvg } from '../components/illustrations/WorldCultureSvg';
import { ChinnuMascot } from '../components/ChinnuMascot';
import { soundEngine } from '../utils/audioEngine';
import { APP_TEXT } from '../data/translations';

export const FestivalsCulture: React.FC = () => {
  const { lang, t, awardStars } = useApp();
  const [tab, setTab] = useState<'festivals' | 'match' | 'food' | 'arts' | 'instruments'>('festivals');

  // Activity 1: Festival Picture Match
  const [festIdx, setFestIdx] = useState(0);
  const [festChoice, setFestChoice] = useState<number | null>(null);

  // Activity 2: Traditional Food ID
  const [foodIdx, setFoodIdx] = useState(0);
  const [foodChoice, setFoodChoice] = useState<number | null>(null);

  // Activity 3: Art Form Match
  const [artIdx, setArtIdx] = useState(0);
  const [artChoice, setArtChoice] = useState<number | null>(null);

  // Activity 4: Instrument Sound Recognition
  const [instIdx, setInstIdx] = useState(0);
  const [instChoice, setInstChoice] = useState<number | null>(null);

  const currentFest = FESTIVALS[festIdx];
  const festOptions = React.useMemo(() => {
    const others = FESTIVALS.filter((f) => f.id !== currentFest.id).slice(0, 3);
    return [currentFest, ...others].sort((a, b) => a.name.en.localeCompare(b.name.en));
  }, [currentFest]);

  const currentFoodFest = FESTIVALS[foodIdx];
  const foodOptions = React.useMemo(() => {
    const others = FESTIVALS.filter((f) => f.id !== currentFoodFest.id).slice(0, 3);
    return [currentFoodFest, ...others].sort((a, b) => a.traditionalFood.en.localeCompare(b.traditionalFood.en));
  }, [currentFoodFest]);

  const currentArt = CULTURAL_ART_FORMS[artIdx];
  const currentInst = TRADITIONAL_INSTRUMENTS[instIdx];

  return (
    <div className="space-y-6 pb-10">
      <div className="clay-card bg-gradient-to-r from-purple-500 to-fuchsia-600 text-white p-6">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold">
          🎉 {lang === 'en' ? 'Festivals and Culture – ഉത്സവങ്ങളും സംസ്കാരവും' : 'ഉത്സവങ്ങളും സംസ്കാരവും'}
        </h1>
        <p className={`text-purple-50 font-semibold mt-1 ${lang === 'ml' ? 'font-ml' : ''}`}>
          {lang === 'en'
            ? 'Celebrate 8 joyful Indian & Kerala festivals, delicious foods, dance arts & musical drums!'
            : '8 ആഘോഷങ്ങളും പരമ്പരാഗത ഭക്ഷണവും കലാരൂപങ്ങളും വാദ്യോപകരണങ്ങളും പരിചയപ്പെടാം!'}
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          {[
            { id: 'festivals', label: { en: '🏮 8 Festivals', ml: '🏮 8 ഉത്സവങ്ങൾ' } },
            { id: 'match', label: { en: '🖼️ Picture Match', ml: '🖼️ ഉത്സവ ചിത്രം' } },
            { id: 'food', label: { en: '🍛 Traditional Foods', ml: '🍛 ഉത്സവ ഭക്ഷണം' } },
            { id: 'arts', label: { en: '🎭 Art Forms', ml: '🎭 കലാരൂപങ്ങൾ' } },
            { id: 'instruments', label: { en: '🥁 Musical Drums', ml: '🥁 വാദ്യോപകരണങ്ങൾ' } },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setTab(btn.id as typeof tab);
              }}
              className={`clay-btn px-3.5 py-2 text-xs sm:text-sm font-extrabold cursor-pointer ${
                tab === btn.id ? 'bg-white text-purple-900' : 'bg-white/25 text-white'
              }`}
            >
              {btn.label[lang]}
            </button>
          ))}
        </div>
      </div>

      <ChinnuMascot
        mood="celebrate"
        message={{
          en: 'All festivals bring families and neighbors together in joy, music, yummy food, and mutual respect!',
          ml: 'എല്ലാ ഉത്സവങ്ങളും സ്നേഹവും സന്തോഷവും ഒരുമയും പകർന്നുതരുന്നു!',
        }}
      />

      {tab === 'festivals' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FESTIVALS.map((f) => (
            <div key={f.id} className="clay-card bg-white p-4 space-y-2.5">
              <FestivalSvg id={f.id} className="w-full h-36" />
              <div className={`inline-block px-2.5 py-0.5 rounded-full bg-gradient-to-r ${f.color} text-white text-[10px] font-black`}>
                {f.regionNote[lang]}
              </div>
              <h2 className="font-display text-xl font-extrabold text-slate-800">{f.name[lang]}</h2>
              <p className={`text-xs font-semibold text-slate-600 ${lang === 'ml' ? 'font-ml' : ''}`}>
                {f.description[lang]}
              </p>
              <div className="text-[11px] font-bold bg-amber-50 rounded-xl p-2 text-amber-900">
                🍛 {f.traditionalFood[lang]}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'match' && (
        <div className="clay-card bg-white p-6 max-w-2xl mx-auto space-y-4">
          <h2 className="font-display text-xl font-extrabold text-slate-800">
            🖼️ {lang === 'en' ? 'Festival Picture Matching: Which Festival Is This?' : 'ചിത്രം നോക്കി ഉത്സവം തിരിച്ചറിയാം!'}
          </h2>
          <FestivalSvg id={currentFest.id} className="w-full h-52" />
          <div className="grid grid-cols-2 gap-3">
            {festOptions.map((opt, idx) => {
              const isCorrect = opt.id === currentFest.id;
              let cls = 'bg-purple-50 hover:bg-purple-100 border-purple-200 text-slate-800';
              if (festChoice !== null) {
                if (isCorrect) cls = 'bg-emerald-500 text-white border-emerald-600';
                else if (festChoice === idx) cls = 'bg-rose-400 text-white border-rose-500';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    if (festChoice !== null) return;
                    setFestChoice(idx);
                    if (isCorrect) {
                      soundEngine.playCorrect();
                      awardStars(2, `fest-match-${currentFest.id}`, 15);
                    } else {
                      soundEngine.playIncorrect();
                    }
                  }}
                  className={`rounded-2xl border-2 p-3 font-extrabold text-sm cursor-pointer transition ${cls}`}
                >
                  {opt.name[lang]}
                </button>
              );
            })}
          </div>
          {festChoice !== null && (
            <div className="flex justify-between items-center pt-2">
              <span className="text-sm font-bold text-slate-700">
                {festOptions[festChoice]?.id === currentFest.id ? t(APP_TEXT.correctFeedback) : currentFest.name[lang]}
              </span>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setFestChoice(null);
                  setFestIdx((i) => (i + 1) % FESTIVALS.length);
                }}
                className="clay-btn bg-purple-500 text-white px-4 py-2 text-xs font-extrabold cursor-pointer"
              >
                {lang === 'en' ? 'Next Festival →' : 'അടുത്തത് →'}
              </button>
            </div>
          )}
        </div>
      )}

      {tab === 'food' && (
        <div className="clay-card bg-white p-6 max-w-2xl mx-auto space-y-4">
          <h2 className="font-display text-xl font-extrabold text-slate-800">
            🍛 {lang === 'en' ? `Which special food do families share on ${currentFoodFest.name.en}?` : `${currentFoodFest.name.ml} ആഘോഷത്തിന് ഒരുക്കുന്ന പ്രധാന വിഭവം ഏത്?`}
          </h2>
          <FestivalSvg id={currentFoodFest.id} className="w-full h-44" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {foodOptions.map((opt, idx) => {
              const isCorrect = opt.id === currentFoodFest.id;
              let cls = 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-slate-800';
              if (foodChoice !== null) {
                if (isCorrect) cls = 'bg-emerald-500 text-white border-emerald-600';
                else if (foodChoice === idx) cls = 'bg-rose-400 text-white border-rose-500';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    if (foodChoice !== null) return;
                    setFoodChoice(idx);
                    if (isCorrect) {
                      soundEngine.playCorrect();
                      awardStars(2, `fest-food-${currentFoodFest.id}`, 15);
                    } else {
                      soundEngine.playIncorrect();
                    }
                  }}
                  className={`rounded-2xl border-2 p-3 font-extrabold text-sm cursor-pointer transition ${cls}`}
                >
                  🍽️ {opt.traditionalFood[lang]}
                </button>
              );
            })}
          </div>
          {foodChoice !== null && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setFoodChoice(null);
                setFoodIdx((i) => (i + 1) % FESTIVALS.length);
              }}
              className="clay-btn bg-amber-500 text-white px-4 py-2 text-xs font-extrabold cursor-pointer"
            >
              {lang === 'en' ? 'Next Food Quiz →' : 'അടുത്തത് →'}
            </button>
          )}
        </div>
      )}

      {tab === 'arts' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CULTURAL_ART_FORMS.map((art) => (
              <div key={art.id} className="clay-card bg-white p-4 space-y-2">
                <div className="text-4xl">{art.icon}</div>
                <div className="text-[11px] font-black text-purple-600 uppercase">{art.origin[lang]}</div>
                <h3 className="font-display text-lg font-extrabold text-slate-800">{art.name[lang]}</h3>
                <p className={`text-xs font-semibold text-slate-600 ${lang === 'ml' ? 'font-ml' : ''}`}>
                  {art.clue[lang]}
                </p>
              </div>
            ))}
          </div>

          <div className="clay-card bg-white p-6 max-w-2xl mx-auto space-y-4">
            <h3 className="font-display text-lg font-extrabold text-slate-800">
              🎭 {lang === 'en' ? 'Art Form Clue Match!' : 'കലാരൂപം തിരിച്ചറിയാം!'}
            </h3>
            <p className="p-3 rounded-2xl bg-purple-50 font-bold text-slate-800 text-sm">
              {currentArt.clue[lang]}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {CULTURAL_ART_FORMS.map((opt, idx) => {
                const isCorrect = opt.id === currentArt.id;
                let cls = 'bg-sky-50 border-sky-200 text-slate-800';
                if (artChoice !== null) {
                  if (isCorrect) cls = 'bg-emerald-500 text-white border-emerald-600';
                  else if (artChoice === idx) cls = 'bg-rose-400 text-white border-rose-500';
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      if (artChoice !== null) return;
                      setArtChoice(idx);
                      if (isCorrect) {
                        soundEngine.playCorrect();
                        awardStars(2, `art-match-${currentArt.id}`, 15);
                      } else {
                        soundEngine.playIncorrect();
                      }
                    }}
                    className={`rounded-2xl border-2 p-3 font-extrabold text-sm cursor-pointer transition ${cls}`}
                  >
                    {opt.icon} {opt.name[lang]}
                  </button>
                );
              })}
            </div>
            {artChoice !== null && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setArtChoice(null);
                  setArtIdx((i) => (i + 1) % CULTURAL_ART_FORMS.length);
                }}
                className="clay-btn bg-purple-500 text-white px-4 py-2 text-xs font-extrabold cursor-pointer"
              >
                {lang === 'en' ? 'Next Art Form →' : 'അടുത്ത കലാരൂപം →'}
              </button>
            )}
          </div>
        </div>
      )}

      {tab === 'instruments' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TRADITIONAL_INSTRUMENTS.map((inst) => (
              <div key={inst.id} className="clay-card bg-white p-4 space-y-2.5 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="text-3xl">
                    {inst.id === 'chenda' ? '🥁' : inst.id === 'bansuri' ? '🪈' : inst.id === 'tabla' ? '🪘' : '🪕'}
                  </div>
                  <div className="text-[11px] font-black text-fuchsia-600 uppercase">{inst.type[lang]}</div>
                  <h3 className="font-display text-lg font-extrabold text-slate-800">{inst.name[lang]}</h3>
                  <p className={`text-xs font-semibold text-slate-600 ${lang === 'ml' ? 'font-ml' : ''}`}>
                    {inst.description[lang]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => soundEngine.playInstrument(inst.soundType)}
                  className="clay-btn bg-fuchsia-500 text-white px-3 py-2 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Play Sound' : 'ശബ്ദം കേൾക്കാം'}</span>
                </button>
              </div>
            ))}
          </div>

          <div className="clay-card bg-white p-6 max-w-2xl mx-auto space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-extrabold text-slate-800">
                🎵 {lang === 'en' ? 'Listen & Guess the Traditional Instrument!' : 'ശബ്ദം കേട്ട് വാദ്യോപകരണം തിരിച്ചറിയൂ!'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setInstChoice(null);
                  setInstIdx(0);
                }}
                className="clay-btn bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t(APP_TEXT.restartBtn)}</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => soundEngine.playInstrument(currentInst.soundType)}
              className="clay-btn bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 text-sm font-extrabold flex items-center gap-2 mx-auto cursor-pointer"
            >
              <Volume2 className="w-5 h-5" />
              <span>{lang === 'en' ? 'Play Mystery Instrument Sound!' : 'വാദ്യത്തിന്റെ ശബ്ദം കേൾപ്പിക്കൂ!'}</span>
            </button>
            <div className="grid grid-cols-2 gap-2.5">
              {TRADITIONAL_INSTRUMENTS.map((opt, idx) => {
                const isCorrect = opt.id === currentInst.id;
                let cls = 'bg-sky-50 border-sky-200 text-slate-800';
                if (instChoice !== null) {
                  if (isCorrect) cls = 'bg-emerald-500 text-white border-emerald-600';
                  else if (instChoice === idx) cls = 'bg-rose-400 text-white border-rose-500';
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      if (instChoice !== null) return;
                      setInstChoice(idx);
                      if (isCorrect) {
                        soundEngine.playCorrect();
                        awardStars(2, `inst-match-${currentInst.id}`, 15);
                      } else {
                        soundEngine.playIncorrect();
                      }
                    }}
                    className={`rounded-2xl border-2 p-3 font-extrabold text-sm cursor-pointer transition ${cls}`}
                  >
                    {opt.name[lang]}
                  </button>
                );
              })}
            </div>
            {instChoice !== null && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setInstChoice(null);
                  setInstIdx((i) => (i + 1) % TRADITIONAL_INSTRUMENTS.length);
                }}
                className="clay-btn bg-purple-500 text-white px-4 py-2 text-xs font-extrabold cursor-pointer"
              >
                {lang === 'en' ? 'Next Sound →' : 'അടുത്ത ശബ്ദം →'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
