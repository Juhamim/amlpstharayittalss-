import React, { useState, useEffect } from 'react';
import { Timer, Trophy, RotateCcw, ArrowRight, Play } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { QUIZ_CATEGORIES, QUIZ_QUESTIONS } from '../data/quizData';
import { QuizCategoryId, QuizDifficulty, QuizQuestion } from '../types';
import { ChinnuMascot } from '../components/ChinnuMascot';
import { KeralaLandmarkSvg, IndiaIllustrationSvg } from '../components/illustrations/LandmarkMonumentSvg';
import { HelperSvg } from '../components/illustrations/HelpersToolsSvg';
import { AnimalSvg, FestivalSvg, HistoryArtifactSvg, VehicleSvg } from '../components/illustrations/WorldCultureSvg';
import { soundEngine } from '../utils/audioEngine';
import { APP_TEXT } from '../data/translations';

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const QuestionVisual: React.FC<{ q: QuizQuestion }> = ({ q }) => {
  if (!q.visualType || !q.visualId) return null;
  switch (q.visualType) {
    case 'kerala-landmark':
      return <KeralaLandmarkSvg id={q.visualId} className="w-48 h-32 mx-auto" />;
    case 'india-monument':
    case 'india-symbol':
      return <IndiaIllustrationSvg id={q.visualId} className="w-48 h-32 mx-auto" />;
    case 'helper':
      return <HelperSvg id={q.visualId} className="w-28 h-28 mx-auto" />;
    case 'festival':
      return <FestivalSvg id={q.visualId} className="w-48 h-32 mx-auto" />;
    case 'history-artifact':
      return <HistoryArtifactSvg id={q.visualId} className="w-28 h-28 mx-auto" />;
    case 'vehicle':
      return <VehicleSvg id={q.visualId} className="w-36 h-24 mx-auto" />;
    case 'animal':
      return <AnimalSvg id={q.visualId} className="w-28 h-28 mx-auto" />;
    default:
      return null;
  }
};

export const QuizArena: React.FC = () => {
  const { lang, t, recordQuizFinish } = useApp();

  const [phase, setPhase] = useState<'setup' | 'playing' | 'summary'>('setup');
  const [selectedCategory, setSelectedCategory] = useState<QuizCategoryId | 'all'>('kerala');
  const [questionCount, setQuestionCount] = useState<5 | 10 | 15>(5);
  const [difficulty, setDifficulty] = useState<QuizDifficulty>(1);
  const [useTimer, setUseTimer] = useState<boolean>(true);

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);

  const startQuiz = () => {
    soundEngine.playTap();
    const pool =
      selectedCategory === 'all'
        ? QUIZ_QUESTIONS
        : QUIZ_QUESTIONS.filter((q) => q.category === selectedCategory);

    // Prioritize chosen difficulty, then fill remaining up to requested count
    const primary = shuffleArray(pool.filter((q) => q.difficulty === difficulty));
    const secondary = shuffleArray(pool.filter((q) => q.difficulty !== difficulty));
    const combined = [...primary, ...secondary].slice(0, questionCount);

    setQuestions(combined);
    setCurrentIdx(0);
    setSelectedOpt(null);
    setCorrectCount(0);
    setTimeLeft(25);
    setPhase('playing');
  };

  useEffect(() => {
    if (phase !== 'playing' || !useTimer || selectedOpt !== null) return;
    if (timeLeft <= 0) {
      soundEngine.playIncorrect();
      setSelectedOpt(-1); // Timed out gently
      return;
    }
    const timerId = window.setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(timerId);
  }, [phase, useTimer, selectedOpt, timeLeft]);

  const currentQ = questions[currentIdx];

  const handleOptionSelect = (idx: number) => {
    if (selectedOpt !== null || !currentQ) return;
    setSelectedOpt(idx);
    if (idx === currentQ.correctIndex) {
      soundEngine.playCorrect();
      setCorrectCount((c) => c + 1);
    } else {
      soundEngine.playIncorrect();
    }
  };

  const handleNext = () => {
    soundEngine.playTap();
    if (currentIdx + 1 >= questions.length) {
      const accuracy = Math.round((correctCount / questions.length) * 100);
      const starsEarned = Math.max(1, Math.round((correctCount / questions.length) * 5));
      recordQuizFinish(accuracy, starsEarned, correctCount * 15);
      setPhase('summary');
    } else {
      setCurrentIdx((i) => i + 1);
      setSelectedOpt(null);
      setTimeLeft(25);
    }
  };

  const diffLabels: Record<QuizDifficulty, { en: string; ml: string; badge: string }> = {
    1: { en: 'Level 1: Easy Explorer', ml: 'ലെവൽ 1: ഈസി എക്സ്പ്ലോറർ', badge: '🌱' },
    2: { en: 'Level 2: Smart Explorer', ml: 'ലെവൽ 2: സ്മാർട്ട് എക്സ്പ്ലോറർ', badge: '🌟' },
    3: { en: 'Level 3: Super Explorer', ml: 'ലെവൽ 3: സൂപ്പർ എക്സ്പ്ലോറർ', badge: '🚀' },
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="clay-card bg-gradient-to-r from-indigo-500 to-violet-600 text-white p-6">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold">
          🧠 {lang === 'en' ? 'Social Science Quiz Arena – അറിവിന്റെ കളിക്കളം' : 'അറിവിന്റെ കളിക്കളം – Quiz Arena'}
        </h1>
        <p className={`text-indigo-100 font-semibold mt-1 ${lang === 'ml' ? 'font-ml' : ''}`}>
          {lang === 'en'
            ? 'Pick your favorite Social Science topic, question count & difficulty level!'
            : 'ഇഷ്ടമുള്ള വിഷയവും ചോദ്യങ്ങളുടെ എണ്ണവും ലെവലും തിരഞ്ഞെടുത്ത് കളിക്കാം!'}
        </p>
      </div>

      {phase === 'setup' && (
        <div className="space-y-6">
          <ChinnuMascot
            mood="think"
            message={{
              en: 'Choose any category below and press Start Quiz! Take your time and read every clue!',
              ml: 'താഴെ നിന്നും ഇഷ്ടമുള്ള വിഷയം തിരഞ്ഞെടുത്ത് ക്വിസ് തുടങ്ങൂ!',
            }}
          />

          <div className="clay-card bg-white p-5 sm:p-6 space-y-6">
            {/* Categories */}
            <div className="space-y-2.5">
              <h2 className="font-display text-lg font-extrabold text-slate-800">
                1. {lang === 'en' ? 'Select Category' : 'വിഷയം തിരഞ്ഞെടുക്കുക'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {QUIZ_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playTap();
                        setSelectedCategory(cat.id);
                      }}
                      className={`rounded-2xl border-2 p-3.5 text-left transition cursor-pointer ${
                        active
                          ? `bg-gradient-to-br ${cat.color} text-white border-white shadow-lg scale-[1.02]`
                          : 'bg-sky-50/70 hover:bg-sky-100 border-sky-200 text-slate-800'
                      }`}
                    >
                      <div className="text-2xl mb-1">{cat.icon}</div>
                      <div className="font-extrabold text-sm">{cat.title[lang]}</div>
                      <div className={`text-[11px] font-semibold ${active ? 'text-white/90' : 'text-slate-600'}`}>
                        {cat.description[lang]}
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setSelectedCategory('all');
                }}
                className={`clay-btn px-4 py-2 text-xs sm:text-sm font-extrabold cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-gradient-to-r from-pink-500 to-amber-500 text-white'
                    : 'bg-amber-50 text-amber-900'
                }`}
              >
                🌈 {lang === 'en' ? 'All Categories Mixed Mega Quiz!' : 'എല്ലാ വിഷയങ്ങളും ചേർന്ന മെഗാ ക്വിസ്!'}
              </button>
            </div>

            {/* Count, Difficulty & Timer */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
              <div className="space-y-2">
                <h3 className="font-extrabold text-sm text-slate-700">
                  2. {lang === 'en' ? 'Questions Count' : 'ചോദ്യങ്ങളുടെ എണ്ണം'}
                </h3>
                <div className="flex gap-2">
                  {([5, 10, 15] as const).map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => {
                        soundEngine.playTap();
                        setQuestionCount(cnt);
                      }}
                      className={`clay-btn flex-1 py-2.5 font-extrabold text-sm cursor-pointer ${
                        questionCount === cnt ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {cnt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-extrabold text-sm text-slate-700">
                  3. {lang === 'en' ? 'Difficulty Level' : 'ലെവൽ തിരഞ്ഞെടുക്കുക'}
                </h3>
                <div className="flex flex-col gap-1.5">
                  {([1, 2, 3] as QuizDifficulty[]).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => {
                        soundEngine.playTap();
                        setDifficulty(lvl);
                      }}
                      className={`rounded-xl border-2 px-3 py-1.5 text-left text-xs font-extrabold cursor-pointer transition ${
                        difficulty === lvl
                          ? 'bg-amber-400 border-amber-500 text-amber-950'
                          : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      {diffLabels[lvl].badge} {diffLabels[lvl][lang]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-extrabold text-sm text-slate-700">
                  4. {lang === 'en' ? 'Countdown Timer' : 'ടൈമർ വേണോ?'}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setUseTimer((v) => !v);
                  }}
                  className={`clay-btn w-full py-3 px-4 font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer ${
                    useTimer ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  <Timer className="w-4 h-4" />
                  <span>
                    {useTimer
                      ? lang === 'en'
                        ? 'Timer ON (25s / Q)'
                        : 'ടൈമർ ഓൺ (25 സെ.)'
                      : lang === 'en'
                        ? 'Timer OFF (Relaxed)'
                        : 'ടൈമർ ഓഫ്'}
                  </span>
                </button>
              </div>
            </div>

            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={startQuiz}
                className="clay-btn bg-gradient-to-r from-emerald-400 to-green-600 text-white px-8 py-3.5 text-base sm:text-lg font-extrabold inline-flex items-center gap-2 cursor-pointer"
              >
                <Play className="w-5 h-5 fill-white" />
                <span>{lang === 'en' ? 'Start Quiz Adventure!' : 'ക്വിസ് തുടങ്ങാം!'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {phase === 'playing' && currentQ && (
        <div className="max-w-3xl mx-auto space-y-5">
          <ChinnuMascot
            compact
            mood={
              selectedOpt === null
                ? 'think'
                : selectedOpt === currentQ.correctIndex
                  ? 'celebrate'
                  : 'encourage'
            }
            message={
              selectedOpt === null
                ? {
                    en: 'Read carefully and tap the right answer!',
                    ml: 'ശ്രദ്ധയോടെ വായിച്ച് ശരിയായ ഉത്തരം തൊടൂ!',
                  }
                : selectedOpt === currentQ.correctIndex
                  ? APP_TEXT.correctFeedback
                  : APP_TEXT.incorrectFeedback
            }
          />

          <div className="clay-card bg-white p-5 sm:p-7 space-y-5">
            {/* Progress & Scoreboard Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-900 font-extrabold text-xs">
                {lang === 'en'
                  ? `Question ${currentIdx + 1} of ${questions.length}`
                  : `ചോദ്യം ${currentIdx + 1} / ${questions.length}`}
              </span>

              <div className="flex items-center gap-2">
                {useTimer && (
                  <span
                    className={`px-3 py-1 rounded-full font-extrabold text-xs flex items-center gap-1 ${
                      timeLeft <= 6 ? 'bg-rose-100 text-rose-800 animate-pulse' : 'bg-sky-100 text-sky-900'
                    }`}
                  >
                    <Timer className="w-3.5 h-3.5" />
                    <span>{timeLeft}s</span>
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs">
                  ⭐ {lang === 'en' ? `Score: ${correctCount * 15}` : `സ്കോർ: ${correctCount * 15}`}
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
              />
            </div>

            <QuestionVisual q={currentQ} />

            <h2 className={`font-display text-xl sm:text-2xl font-extrabold text-slate-800 leading-snug ${lang === 'ml' ? 'font-ml' : ''}`}>
              {currentQ.question[lang]}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentQ.options.map((opt, idx) => {
                const isCorrect = idx === currentQ.correctIndex;
                const isPicked = selectedOpt === idx;
                let cls = 'bg-sky-50 hover:bg-sky-100 border-sky-200 text-slate-800';
                if (selectedOpt !== null) {
                  if (isCorrect) cls = 'bg-emerald-500 border-emerald-600 text-white shadow-md';
                  else if (isPicked) cls = 'bg-rose-400 border-rose-500 text-white';
                  else cls = 'bg-slate-100 border-slate-200 text-slate-400';
                }
                const letters = ['A', 'B', 'C', 'D'];
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={selectedOpt !== null}
                    onClick={() => handleOptionSelect(idx)}
                    className={`rounded-2xl border-2 p-3.5 text-left font-extrabold text-sm sm:text-base flex items-center gap-3 cursor-pointer transition ${cls}`}
                  >
                    <span className="w-8 h-8 rounded-full bg-white/80 text-slate-800 flex items-center justify-center font-black text-xs shrink-0">
                      {letters[idx]}
                    </span>
                    <span className={lang === 'ml' ? 'font-ml' : ''}>{opt[lang]}</span>
                  </button>
                );
              })}
            </div>

            {selectedOpt !== null && (
              <div className="rounded-2xl bg-amber-50 border-2 border-amber-200 p-4 space-y-3 animate-pop-in">
                <div className="font-extrabold text-sm text-slate-800">
                  {selectedOpt === currentQ.correctIndex ? t(APP_TEXT.correctFeedback) : t(APP_TEXT.incorrectFeedback)}
                </div>
                <p className={`text-xs sm:text-sm font-bold text-slate-700 ${lang === 'ml' ? 'font-ml' : ''}`}>
                  💡 {currentQ.explanation[lang]}
                </p>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="clay-btn bg-indigo-500 text-white px-5 py-2.5 text-sm font-extrabold flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>
                      {currentIdx + 1 >= questions.length
                        ? lang === 'en'
                          ? 'See Final Scoreboard!'
                          : 'ഫലം കാണാം!'
                        : lang === 'en'
                          ? 'Next Question'
                          : 'അടുത്ത ചോദ്യം'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {phase === 'summary' && (
        <div className="max-w-xl mx-auto clay-card bg-white p-7 text-center space-y-5 animate-pop-in">
          <div className="w-24 h-24 rounded-full bg-amber-100 mx-auto flex items-center justify-center">
            <Trophy className="w-12 h-12 text-amber-500" />
          </div>
          <h2 className="font-display text-3xl font-extrabold text-slate-800">
            🎉 {lang === 'en' ? 'Quiz Celebration!' : 'ക്വിസ് വിജയമാഘോഷിക്കാം!'}
          </h2>
          <p className="text-base font-bold text-slate-600">
            {lang === 'en'
              ? `You answered ${correctCount} out of ${questions.length} questions right!`
              : `${questions.length} ചോദ്യങ്ങളിൽ ${correctCount} എണ്ണത്തിന് ശരിയുത്തരം നൽകി!`}
          </p>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-sky-50 p-3">
              <div className="text-xs font-bold text-sky-700">{lang === 'en' ? 'Accuracy' : 'കൃത്യത'}</div>
              <div className="font-display text-2xl font-extrabold text-sky-900">
                {Math.round((correctCount / questions.length) * 100)}%
              </div>
            </div>
            <div className="rounded-2xl bg-amber-50 p-3">
              <div className="text-xs font-bold text-amber-700">{t(APP_TEXT.starsLabel)}</div>
              <div className="font-display text-2xl font-extrabold text-amber-900">
                +{Math.max(1, Math.round((correctCount / questions.length) * 5))} ⭐
              </div>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-3">
              <div className="text-xs font-bold text-emerald-700">{t(APP_TEXT.scoreLabel)}</div>
              <div className="font-display text-2xl font-extrabold text-emerald-900">
                +{correctCount * 15}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={startQuiz}
              className="clay-btn bg-indigo-500 text-white px-6 py-2.5 text-sm font-extrabold flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t(APP_TEXT.restartBtn)}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setPhase('setup');
              }}
              className="clay-btn bg-amber-400 text-amber-950 px-6 py-2.5 text-sm font-extrabold cursor-pointer"
            >
              {lang === 'en' ? 'Change Category' : 'മറ്റൊരു വിഷയം'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
