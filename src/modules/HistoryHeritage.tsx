import React, { useState } from 'react';
import { Clock, CheckCircle2, Sparkles, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HISTORY_TOPICS, MUSEUM_ARTIFACTS, TIME_TRAVELLER_STOPS } from '../data/historyData';
import { HistoryArtifactSvg } from '../components/illustrations/WorldCultureSvg';
import { ChinnuMascot } from '../components/ChinnuMascot';
import { soundEngine } from '../utils/audioEngine';
import { APP_TEXT } from '../data/translations';

export const HistoryHeritage: React.FC = () => {
  const { lang, t, awardStars } = useApp();
  const [tab, setTab] = useState<'learn' | 'timetravel' | 'museum'>('learn');

  const [stopIdx, setStopIdx] = useState(0);
  const [stopChoice, setStopChoice] = useState<number | null>(null);
  const [completedStops, setCompletedStops] = useState<string[]>([]);

  const [selectedArtifactId, setSelectedArtifactId] = useState<string | null>(MUSEUM_ARTIFACTS[0].id);
  const [matchedArtifacts, setMatchedArtifacts] = useState<string[]>([]);
  const [museumFeedback, setMuseumFeedback] = useState<'correct' | 'wrong' | null>(null);

  const currentStop = TIME_TRAVELLER_STOPS[stopIdx];

  const shuffledUses = React.useMemo(
    () =>
      [...MUSEUM_ARTIFACTS].sort(
        (a, b) => a.name.en.length - b.name.en.length || a.id.localeCompare(b.id)
      ),
    []
  );

  const topicImageMap: Record<string, string> = {
    'what-is-history': 'palm-leaf',
    'early-shelters': 'ancient-village',
    'old-inventions': 'ancient-tools',
    'traditional-work': 'clay-pot',
  };

  const handleStopAnswer = (idx: number) => {
    if (stopChoice !== null) return;
    setStopChoice(idx);
    if (idx === currentStop.question.correctIndex) {
      soundEngine.playCorrect();
      if (!completedStops.includes(currentStop.id)) {
        const next = [...completedStops, currentStop.id];
        setCompletedStops(next);
        awardStars(2, next.length >= 3 ? 'time-traveller' : undefined, 25);
      }
    } else {
      soundEngine.playIncorrect();
    }
  };

  const handleMuseumMatch = (useArtifactId: string) => {
    if (!selectedArtifactId || matchedArtifacts.includes(useArtifactId)) return;
    if (selectedArtifactId === useArtifactId) {
      soundEngine.playCorrect();
      const next = [...matchedArtifacts, useArtifactId];
      setMatchedArtifacts(next);
      setMuseumFeedback('correct');
      const remaining = MUSEUM_ARTIFACTS.find((a) => !next.includes(a.id));
      setSelectedArtifactId(remaining ? remaining.id : null);
      if (next.length === MUSEUM_ARTIFACTS.length) {
        awardStars(4, 'mystery-museum', 45);
      } else {
        awardStars(1, undefined, 10);
      }
    } else {
      soundEngine.playIncorrect();
      setMuseumFeedback('wrong');
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="clay-card bg-gradient-to-r from-amber-700 to-yellow-700 text-white p-6">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold">
          🏛️ {lang === 'en' ? 'History and Heritage' : 'ചരിത്രവും പൈതൃകവും'}
        </h1>
        <p className={`text-amber-50 font-semibold mt-1 ${lang === 'ml' ? 'font-ml' : ''}`}>
          {lang === 'en'
            ? 'Explore how people lived long ago, travel through 5 historical eras, and identify real museum artifacts.'
            : 'പണ്ടുകാലത്തെ ജീവിതവും നാലുകെട്ടുകളും കോട്ടകളും മ്യൂസിയം വസ്തുക്കളും പരിചയപ്പെടാം!'}
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          {[
            { id: 'learn', label: { en: 'Story of History', ml: '📜 എന്താണ് ചരിത്രം?' } },
            { id: 'timetravel', label: { en: 'Time Traveller (5 Stops)', ml: '⏳ ചരിത്ര യാത്ര (5 ഘട്ടങ്ങൾ)' } },
            { id: 'museum', label: { en: 'Mystery Museum Match', ml: '🏺 മ്യൂസിയം വസ്തുക്കൾ' } },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setTab(btn.id as typeof tab);
              }}
              className={`clay-btn px-4 py-2 text-xs sm:text-sm font-extrabold cursor-pointer ${
                tab === btn.id ? 'bg-white text-amber-950' : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              {btn.label[lang]}
            </button>
          ))}
        </div>
      </div>

      <ChinnuMascot
        mood={
          (tab === 'timetravel' && stopChoice !== null && stopChoice === currentStop.question.correctIndex) ||
          museumFeedback === 'correct'
            ? 'celebrate'
            : museumFeedback === 'wrong' || (tab === 'timetravel' && stopChoice !== null)
              ? 'encourage'
              : 'think'
        }
        message={
          tab === 'learn'
            ? {
                en: 'History helps us discover early homes, old inventions like the wheel, and traditional crafts!',
                ml: 'പണ്ടത്തെ വീടുകളും ചക്രത്തിന്റെ കണ്ടുപിടുത്തവും പഴയ തൊഴിലുകളും നമുക്ക് ചരിത്രത്തിലൂടെ പഠിക്കാം!',
              }
            : tab === 'timetravel'
              ? {
                  en: `Welcome to ${currentStop.title.en}! Read the story and answer the question!`,
                  ml: `${currentStop.title.ml} ഘട്ടത്തിലേക്ക് സ്വാഗതം! വിവരണം വായിച്ച് ചോദ്യത്തിന് ഉത്തരം പറയൂ!`,
                }
              : museumFeedback === 'correct'
                ? APP_TEXT.correctFeedback
                : museumFeedback === 'wrong'
                  ? APP_TEXT.incorrectFeedback
                  : {
                      en: 'Tap an ancient object on the left, then tap what people used it for on the right!',
                      ml: 'ഇടതുവശത്തെ പഴയ വസ്തു തിരഞ്ഞെടുത്ത്, അത് എന്തിനാണ് ഉപയോഗിച്ചിരുന്നതെന്ന് വലതുവശത്ത് തൊടൂ!',
                    }
        }
      />

      {tab === 'learn' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {HISTORY_TOPICS.map((topic) => (
            <div key={topic.id} className="clay-card bg-white p-5 flex flex-col sm:flex-row items-start gap-4">
              <HistoryArtifactSvg
                id={topicImageMap[topic.id] || 'palm-leaf'}
                className="w-full sm:w-32 h-36 sm:h-28 shrink-0"
              />
              <div className="space-y-1.5">
                <h2 className="font-display text-xl font-extrabold text-slate-800">{topic.title[lang]}</h2>
                <p className={`text-sm text-slate-600 font-semibold leading-relaxed ${lang === 'ml' ? 'font-ml' : ''}`}>
                  {topic.description[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'timetravel' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {TIME_TRAVELLER_STOPS.map((stop, idx) => {
              const done = completedStops.includes(stop.id);
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setStopIdx(idx);
                    setStopChoice(null);
                  }}
                  className={`clay-btn px-4 py-2 text-xs sm:text-sm font-extrabold cursor-pointer flex items-center gap-1.5 ${
                    stopIdx === idx
                      ? 'bg-amber-600 text-white'
                      : done
                        ? 'bg-emerald-100 text-emerald-900'
                        : 'bg-white text-slate-700'
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  <span>{stop.title[lang]}</span>
                  {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                </button>
              );
            })}
          </div>

          <div className="clay-card bg-white p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-black text-xs">
                {currentStop.eraLabel[lang]}
              </span>
              <span className="text-xs font-extrabold text-emerald-700">
                {completedStops.length} / {TIME_TRAVELLER_STOPS.length}{' '}
                {lang === 'en' ? 'Stops Solved' : 'ഘട്ടങ്ങൾ പൂർത്തിയായി'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-5 space-y-2">
                <HistoryArtifactSvg id={currentStop.illustrationId} className="w-full h-52" />
                <h2 className="font-display text-xl font-extrabold text-center text-slate-800">
                  {currentStop.title[lang]}
                </h2>
              </div>

              <div className="md:col-span-7 space-y-3">
                <p className={`text-slate-800 font-bold text-base ${lang === 'ml' ? 'font-ml' : ''}`}>
                  {currentStop.story[lang]}
                </p>
                <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200 text-xs sm:text-sm font-bold text-sky-900">
                  💡 {currentStop.fact[lang]}
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 sm:p-5 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-black uppercase text-amber-900">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>{lang === 'en' ? 'History Question' : 'ചരിത്ര ചോദ്യം'}</span>
              </div>
              <p className={`font-extrabold text-slate-800 ${lang === 'ml' ? 'font-ml' : ''}`}>
                {currentStop.question.prompt[lang]}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentStop.question.options.map((opt, idx) => {
                  const isCorrect = idx === currentStop.question.correctIndex;
                  const isPicked = stopChoice === idx;
                  let cls = 'bg-white hover:bg-amber-100 text-slate-800 border-amber-200';
                  if (stopChoice !== null) {
                    if (isCorrect) cls = 'bg-emerald-600 text-white border-emerald-700';
                    else if (isPicked) cls = 'bg-rose-500 text-white border-rose-600';
                    else cls = 'bg-white/60 text-slate-400 border-slate-200';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleStopAnswer(idx)}
                      className={`rounded-2xl border-2 px-4 py-3 text-left font-extrabold text-sm cursor-pointer transition ${cls}`}
                    >
                      {opt[lang]}
                    </button>
                  );
                })}
              </div>

              {stopChoice !== null && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                  <span className="text-xs sm:text-sm font-bold text-slate-700">
                    🌟 {currentStop.question.explanation[lang]}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      setStopChoice(null);
                      setStopIdx((i) => (i + 1) % TIME_TRAVELLER_STOPS.length);
                    }}
                    className="clay-btn bg-amber-600 text-white px-4 py-2 text-xs font-extrabold cursor-pointer"
                  >
                    {lang === 'en' ? 'Next Stop →' : 'അടുത്ത ഘട്ടം →'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === 'museum' && (
        <div className="clay-card bg-white p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-extrabold text-slate-800">
              🏺 {lang === 'en' ? 'Mystery Museum: Match Artifact to Its Use!' : 'മ്യൂസിയം വസ്തുക്കളെ അവയുടെ ഉപയോഗവുമായി ചേർക്കാം!'}
            </h2>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setMatchedArtifacts([]);
                setSelectedArtifactId(MUSEUM_ARTIFACTS[0].id);
                setMuseumFeedback(null);
              }}
              className="clay-btn bg-slate-100 text-slate-700 px-3.5 py-1.5 text-xs font-extrabold flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t(APP_TEXT.restartBtn)}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="text-xs font-black uppercase text-amber-800">
                {lang === 'en' ? '1. Pick an Artifact:' : '1. പഴയ വസ്തു തിരഞ്ഞെടുക്കുക:'}
              </div>
              {MUSEUM_ARTIFACTS.map((art) => {
                const matched = matchedArtifacts.includes(art.id);
                const selected = selectedArtifactId === art.id;
                return (
                  <button
                    key={art.id}
                    type="button"
                    disabled={matched}
                    onClick={() => {
                      soundEngine.playTap();
                      setSelectedArtifactId(art.id);
                      setMuseumFeedback(null);
                    }}
                    className={`w-full rounded-2xl border-2 p-3 flex items-center gap-3 text-left transition cursor-pointer ${
                      matched
                        ? 'bg-emerald-50 border-emerald-400 opacity-75'
                        : selected
                          ? 'bg-amber-100 border-amber-500 shadow-md scale-[1.01]'
                          : 'bg-white border-slate-200 hover:bg-amber-50'
                    }`}
                  >
                    <HistoryArtifactSvg id={art.illustrationId} className="w-20 h-16 shrink-0" />
                    <div className="flex-1">
                      <div className="font-extrabold text-slate-800 text-sm sm:text-base">{art.name[lang]}</div>
                      {matched && (
                        <div className="text-xs font-bold text-emerald-700">✓ {art.funFact[lang]}</div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              <div className="text-xs font-black uppercase text-sky-800">
                {lang === 'en' ? '2. Match Its Historical Use:' : '2. ശരിയായ ഉപയോഗം തൊടുക:'}
              </div>
              {shuffledUses.map((item) => {
                const matched = matchedArtifacts.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={matched}
                    onClick={() => handleMuseumMatch(item.id)}
                    className={`w-full rounded-2xl border-2 p-4 text-left transition cursor-pointer ${
                      matched
                        ? 'bg-emerald-600 text-white border-emerald-700'
                        : 'bg-sky-50 hover:bg-sky-100 text-slate-800 border-sky-200'
                    }`}
                  >
                    <div className={`font-bold text-sm leading-snug ${lang === 'ml' ? 'font-ml' : ''}`}>
                      {item.useDescription[lang]}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {matchedArtifacts.length === MUSEUM_ARTIFACTS.length && (
            <div className="p-4 rounded-2xl bg-emerald-100 border-2 border-emerald-400 text-emerald-950 font-extrabold text-center">
              🎉 {lang === 'en' ? 'Bravo! You solved all 5 Mystery Museum treasures!' : 'അഭിനന്ദനങ്ങൾ! മ്യൂസിയത്തിലെ 5 വസ്തുക്കളും നീ തിരിച്ചറിഞ്ഞു!'}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
