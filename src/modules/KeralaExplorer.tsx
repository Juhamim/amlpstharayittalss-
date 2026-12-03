import React, { useState } from 'react';
import { CheckCircle2, Layers, MapPin, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  KERALA_DISTRICTS,
  KERALA_GEO_LAYERS,
  KERALA_LANDMARKS,
} from '../data/keralaDistricts';
import { KeralaDistrict } from '../types';
import { KeralaSvgMap } from '../components/KeralaSvgMap';
import { KeralaLandmarkSvg } from '../components/illustrations/LandmarkMonumentSvg';
import { ChinnuMascot } from '../components/ChinnuMascot';
import { soundEngine } from '../utils/audioEngine';
import { APP_TEXT } from '../data/translations';

export const KeralaExplorer: React.FC = () => {
  const { lang, t, progress, visitDistrict, completeDistrictQuiz } = useApp();
  const [selected, setSelected] = useState<KeralaDistrict>(KERALA_DISTRICTS[13]); // Start on Thiruvananthapuram or Alappuzha
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [showLayers, setShowLayers] = useState({
    capital: true,
    rivers: true,
    backwaters: true,
    ghats: true,
  });

  const handleSelectDistrict = (dist: KeralaDistrict) => {
    soundEngine.playDistrictClick(dist.coastal);
    setSelected(dist);
    setQuizAnswer(null);
    visitDistrict(dist.id);
  };

  const handleDistrictQuiz = (idx: number) => {
    if (quizAnswer !== null) return;
    setQuizAnswer(idx);
    if (idx === selected.quickQuestion.correctIndex) {
      soundEngine.playCorrect();
      completeDistrictQuiz(selected.id);
    } else {
      soundEngine.playIncorrect();
    }
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header Banner */}
      <div className="clay-card bg-gradient-to-r from-emerald-500 to-green-600 text-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold">
            🌴 {lang === 'en' ? 'Kerala Explorer – കേരളത്തെ അറിയാം' : 'കേരളത്തെ അറിയാം – Kerala Explorer'}
          </h1>
          <p className={`text-emerald-50 font-semibold mt-1 ${lang === 'ml' ? 'font-ml' : ''}`}>
            {lang === 'en'
              ? 'Tap all 14 districts on the map, explore rivers & backwaters, and answer quick questions!'
              : 'കേരളത്തിലെ 14 ജില്ലകളിലും തൊട്ടു നോക്കൂ, നദികളും കായലുകളും കണ്ടു ചോദ്യങ്ങൾക്ക് ഉത്തരം നൽകൂ!'}
          </p>
        </div>

        <div className="clay-card bg-white/95 text-emerald-950 px-4 py-2.5 text-center shrink-0">
          <div className="text-xs font-black uppercase">
            {lang === 'en' ? 'Districts Explored' : 'സന്ദർശിച്ച ജില്ലകൾ'}
          </div>
          <div className="font-display text-2xl font-extrabold text-emerald-600">
            {progress.visitedDistricts.length} / 14
          </div>
        </div>
      </div>

      <ChinnuMascot
        mood={
          quizAnswer !== null
            ? quizAnswer === selected.quickQuestion.correctIndex
              ? 'celebrate'
              : 'encourage'
            : selected.id === 'alappuzha'
              ? 'boat'
              : 'wave'
        }
        message={
          quizAnswer !== null
            ? quizAnswer === selected.quickQuestion.correctIndex
              ? APP_TEXT.correctFeedback
              : APP_TEXT.incorrectFeedback
            : {
                en: `You selected ${selected.name.en}! Read the fun facts and try the quick star question!`,
                ml: `നീ ${selected.name.ml} തിരഞ്ഞെടുത്തു! വിവരങ്ങൾ വായിച്ച് നക്ഷത്ര ചോദ്യത്തിന് ഉത്തരം പറയൂ!`,
              }
        }
      />

      {/* Quick 14 District Chip Bar */}
      <div className="clay-card bg-white p-3.5">
        <div className="text-xs font-black text-slate-500 uppercase mb-2 px-1">
          {lang === 'en' ? 'All 14 Districts of Kerala (North → South):' : 'കേരളത്തിലെ 14 ജില്ലകൾ (വടക്ക് → തെക്ക്):'}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {KERALA_DISTRICTS.map((d) => {
            const visited = progress.visitedDistricts.includes(d.id);
            const active = selected.id === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => handleSelectDistrict(d)}
                className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition cursor-pointer flex items-center gap-1 border ${
                  active
                    ? 'bg-emerald-500 text-white border-emerald-600 shadow'
                    : visited
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-sky-50'
                }`}
              >
                <span>{d.name[lang]}</span>
                {visited && <span className="text-amber-500">★</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Interactive Map + District Info & Quick Question */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="clay-card bg-white p-4">
            <KeralaSvgMap
              lang={lang}
              selectedDistrictId={selected.id}
              visitedDistricts={progress.visitedDistricts}
              onSelectDistrict={handleSelectDistrict}
              showLayers={showLayers}
            />
          </div>

          {/* Geo Layers Controls */}
          <div className="clay-card bg-white p-4 space-y-2.5">
            <div className="flex items-center gap-1.5 font-extrabold text-sm text-slate-800">
              <Layers className="w-4 h-4 text-emerald-600" />
              <span>{lang === 'en' ? 'Kerala Geography Layers' : 'കേരള ഭൂമിശാസ്ത്ര ഘടകങ്ങൾ'}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['capital', { en: '★ Capital', ml: '★ തലസ്ഥാനം' }],
                  ['rivers', { en: '〰️ Rivers', ml: '〰️ നദികൾ' }],
                  ['backwaters', { en: '🛶 Backwaters', ml: '🛶 കായലുകൾ' }],
                  ['ghats', { en: '⛰️ Western Ghats', ml: '⛰️ പശ്ചിമഘട്ടം' }],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setShowLayers((prev) => ({ ...prev, [key]: !prev[key] }));
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer border transition ${
                    showLayers[key]
                      ? 'bg-sky-500 text-white border-sky-600'
                      : 'bg-slate-100 text-slate-600 border-slate-200'
                  }`}
                >
                  {label[lang]}
                </button>
              ))}
            </div>
            <div className="space-y-1.5 pt-1">
              {KERALA_GEO_LAYERS.map((g) => (
                <div key={g.id} className="text-xs bg-emerald-50/70 rounded-xl px-3 py-1.5 text-slate-700 font-semibold">
                  <span className="font-extrabold text-emerald-800">{g.label[lang]}: </span>
                  {g.detail[lang]}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Selected District Details & Mini Quiz */}
        <div className="lg:col-span-7 space-y-5">
          <div className="clay-card bg-white p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs mb-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>
                    {selected.coastal
                      ? lang === 'en'
                        ? 'Coastal District (Arabian Sea)'
                        : 'തീരദേശ ജില്ല (അറബിക്കടൽ)'
                      : lang === 'en'
                        ? 'Inland / Highland District'
                        : 'ഉൾനാടൻ / മലയോര ജില്ല'}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-800">
                  {selected.name.en} — <span className="font-ml text-emerald-700">{selected.name.ml}</span>
                </h2>
                <div className="text-xs sm:text-sm font-bold text-slate-500">
                  {lang === 'en' ? 'District HQ:' : 'ആസ്ഥാനം:'} {selected.capitalTown[lang]} • {selected.landmarkName[lang]}
                </div>
              </div>

              {progress.completedDistrictQuizzes.includes(selected.id) && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-xs">
                  <CheckCircle2 className="w-4 h-4" />
                  {lang === 'en' ? 'Star Earned!' : 'നക്ഷത്രം നേടി!'}
                </span>
              )}
            </div>

            <KeralaLandmarkSvg id={selected.illustrationId} className="w-full h-48 sm:h-52" />

            <div className="space-y-2">
              {selected.facts.map((f, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-2xl bg-sky-50 border border-sky-100 text-slate-800 font-bold text-sm ${
                    lang === 'ml' ? 'font-ml' : ''
                  }`}
                >
                  ✨ {f[lang]}
                </div>
              ))}
            </div>

            {/* District Quick Question */}
            <div className="rounded-3xl bg-gradient-to-br from-amber-50 to-yellow-50 border-2 border-amber-200 p-4 sm:p-5 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-black uppercase text-amber-800">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>{lang === 'en' ? 'Quick Star Question (+2 Stars)' : 'വേഗത്തിലൊരു ചോദ്യം (+2 നക്ഷത്രങ്ങൾ)'}</span>
              </div>
              <p className={`font-extrabold text-slate-800 text-base ${lang === 'ml' ? 'font-ml' : ''}`}>
                {selected.quickQuestion.question[lang]}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selected.quickQuestion.options.map((opt, idx) => {
                  const isCorrect = idx === selected.quickQuestion.correctIndex;
                  const isPicked = quizAnswer === idx;
                  let cls = 'bg-white hover:bg-amber-100 text-slate-800 border-amber-200';
                  if (quizAnswer !== null) {
                    if (isCorrect) cls = 'bg-emerald-500 text-white border-emerald-600';
                    else if (isPicked) cls = 'bg-rose-400 text-white border-rose-500';
                    else cls = 'bg-white/60 text-slate-400 border-slate-200';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleDistrictQuiz(idx)}
                      className={`rounded-2xl border-2 px-4 py-2.5 text-left font-extrabold text-sm cursor-pointer transition ${cls}`}
                    >
                      {opt[lang]}
                    </button>
                  );
                })}
              </div>

              {quizAnswer !== null && (
                <div className="text-xs sm:text-sm font-bold text-slate-700 bg-white/80 rounded-xl p-3">
                  💡 {selected.quickQuestion.explanation[lang]}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Featured Kerala Landmarks Gallery */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-extrabold text-slate-800">
          ✨ {lang === 'en' ? 'Featured Kerala Landmarks' : 'കേരളത്തിലെ മനോഹര കാഴ്ചകൾ'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {KERALA_LANDMARKS.map((lm) => (
            <div key={lm.id} className="clay-card bg-white p-4 space-y-2.5">
              <KeralaLandmarkSvg id={lm.illustrationId} className="w-full h-36" />
              <div className="text-[11px] font-black text-emerald-700 uppercase">{lm.district[lang]}</div>
              <h3 className="font-display text-lg font-extrabold text-slate-800">{lm.title[lang]}</h3>
              <p className={`text-xs font-semibold text-slate-600 ${lang === 'ml' ? 'font-ml' : ''}`}>
                {lm.description[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
