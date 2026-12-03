import React, { useState } from 'react';
import { RotateCcw, CheckCircle2, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TRANSPORT_CATEGORIES, TransportCategory, VEHICLES } from '../data/transportData';
import { ANIMAL_HABITATS, HABITATS, HabitatId, NATURE_TREASURE_OBJECTS } from '../data/natureData';
import { FESTIVALS } from '../data/festivalsData';
import { AnimalSvg, FestivalSvg, VehicleSvg } from '../components/illustrations/WorldCultureSvg';
import { soundEngine } from '../utils/audioEngine';
import { APP_TEXT } from '../data/translations';

// 5. TRANSPORT SORTING
export const TransportSortingGame: React.FC = () => {
  const { lang, t, winMiniGame } = useApp();
  const [selectedId, setSelectedId] = useState<string>(VEHICLES[0].id);
  const [sortedIds, setSortedIds] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState(false);

  const handleSort = (cat: TransportCategory) => {
    const v = VEHICLES.find((x) => x.id === selectedId);
    if (!v || sortedIds.includes(v.id)) return;
    if (v.category === cat) {
      soundEngine.playSnap();
      const next = [...sortedIds, v.id];
      setSortedIds(next);
      setScore((s) => s + 15);
      setWrong(false);
      const rem = VEHICLES.find((x) => !next.includes(x.id));
      if (rem) setSelectedId(rem.id);
      if (next.length === VEHICLES.length) {
        winMiniGame('transport-sorting', 4);
      }
    } else {
      soundEngine.playIncorrect();
      setWrong(true);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-slate-700">
          {lang === 'en'
            ? 'Drag or tap each vehicle and place it in Road, Rail, Water, or Air!'
            : 'ഓരോ വാഹനവും കര, റെയിൽ, ജലം, വായു എന്നിവയിൽ ശരിയായതിലേക്ക് മാറ്റുക!'}
        </p>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs">
            ⭐ {score}
          </span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setSortedIds([]);
              setSelectedId(VEHICLES[0].id);
              setWrong(false);
              setScore(0);
            }}
            className="clay-btn bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-700 cursor-pointer flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t(APP_TEXT.restartBtn)}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {VEHICLES.map((v) => {
          const done = sortedIds.includes(v.id);
          const active = selectedId === v.id && !done;
          return (
            <button
              key={v.id}
              type="button"
              disabled={done}
              draggable={!done}
              onDragStart={() => setSelectedId(v.id)}
              onClick={() => {
                soundEngine.playTap();
                setSelectedId(v.id);
                setWrong(false);
              }}
              className={`rounded-2xl border-2 p-2.5 flex flex-col items-center gap-1 cursor-pointer transition ${
                done
                  ? 'bg-emerald-50 border-emerald-400 opacity-50'
                  : active
                    ? 'bg-amber-100 border-amber-500 scale-105 shadow'
                    : 'bg-white border-sky-200 hover:bg-sky-50'
              }`}
            >
              <div className={active ? 'animate-vehicle-cruise' : ''}>
                <VehicleSvg id={v.id} className="w-20 h-14" />
              </div>
              <span className="font-extrabold text-xs text-slate-800">{v.name[lang]}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {TRANSPORT_CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleSort(cat.id)}
            onClick={() => handleSort(cat.id)}
            role="button"
            tabIndex={0}
            className={`clay-card bg-gradient-to-br ${cat.color} text-white p-4 text-center cursor-pointer`}
          >
            <div className="text-2xl">
              {cat.id === 'road' ? '🛣️' : cat.id === 'rail' ? '🛤️' : cat.id === 'water' ? '🌊' : '☁️'}
            </div>
            <div className="font-extrabold text-sm">{cat.label[lang]}</div>
          </div>
        ))}
      </div>

      {wrong && (
        <div className="p-2.5 rounded-xl bg-amber-100 text-amber-950 text-xs font-bold text-center">
          {t(APP_TEXT.incorrectFeedback)}
        </div>
      )}
      {sortedIds.length === VEHICLES.length && (
        <div className="p-4 rounded-2xl bg-emerald-100 border-2 border-emerald-400 text-emerald-950 font-extrabold text-center animate-pop-in">
          🎉 {lang === 'en' ? 'Transport Master! All 8 vehicles sorted!' : '8 വാഹനങ്ങളും കൃത്യമായി വേർതിരിച്ചു!'}
        </div>
      )}
    </div>
  );
};

// 6. ANIMAL HABITAT MATCH
export const AnimalHabitatGame: React.FC = () => {
  const { lang, t, winMiniGame } = useApp();
  const [selectedId, setSelectedId] = useState<string>(ANIMAL_HABITATS[0].id);
  const [matched, setMatched] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState(false);

  const handleHabitat = (hab: HabitatId) => {
    const animal = ANIMAL_HABITATS.find((a) => a.id === selectedId);
    if (!animal || matched.includes(animal.id)) return;
    if (animal.habitat === hab) {
      soundEngine.playSnap();
      const next = [...matched, animal.id];
      setMatched(next);
      setScore((s) => s + 15);
      setWrong(false);
      const rem = ANIMAL_HABITATS.find((a) => !next.includes(a.id));
      if (rem) setSelectedId(rem.id);
      if (next.length === ANIMAL_HABITATS.length) {
        winMiniGame('animal-habitat', 4);
      }
    } else {
      soundEngine.playIncorrect();
      setWrong(true);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-slate-700">
          {lang === 'en'
            ? 'Help every animal find its cozy home: Forest, Ocean, Desert, or River!'
            : 'ഓരോ ജീവിക്കും അതിന്റെ വാസസ്ഥലം കണ്ടെത്താൻ സഹായിക്കൂ!'}
        </p>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs">
            ⭐ {score}
          </span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setMatched([]);
              setSelectedId(ANIMAL_HABITATS[0].id);
              setScore(0);
              setWrong(false);
            }}
            className="clay-btn bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-700 cursor-pointer"
          >
            {t(APP_TEXT.restartBtn)}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {ANIMAL_HABITATS.map((a) => {
          const done = matched.includes(a.id);
          const active = selectedId === a.id && !done;
          return (
            <button
              key={a.id}
              type="button"
              disabled={done}
              draggable={!done}
              onDragStart={() => setSelectedId(a.id)}
              onClick={() => {
                soundEngine.playTap();
                setSelectedId(a.id);
                setWrong(false);
              }}
              className={`rounded-2xl border-2 p-2.5 flex flex-col items-center gap-1 cursor-pointer transition ${
                done
                  ? 'bg-emerald-50 border-emerald-400 opacity-50'
                  : active
                    ? 'bg-amber-100 border-amber-500 scale-105 shadow'
                    : 'bg-white border-sky-200 hover:bg-sky-50'
              }`}
            >
              <AnimalSvg id={a.id} className="w-16 h-16" />
              <span className="font-extrabold text-xs text-slate-800">{a.name[lang]}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {HABITATS.map((h) => (
          <div
            key={h.id}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleHabitat(h.id)}
            onClick={() => handleHabitat(h.id)}
            role="button"
            tabIndex={0}
            className={`clay-card ${h.color} text-white p-4 text-center cursor-pointer`}
          >
            <div className="text-2xl">
              {h.id === 'forest' ? '🌲' : h.id === 'ocean' ? '🌊' : h.id === 'desert' ? '🏜️' : '💧'}
            </div>
            <div className="font-extrabold text-sm">{h.label[lang]}</div>
          </div>
        ))}
      </div>

      {wrong && (
        <div className="p-2.5 rounded-xl bg-amber-100 text-amber-950 text-xs font-bold text-center">
          {t(APP_TEXT.incorrectFeedback)}
        </div>
      )}
      {matched.length === ANIMAL_HABITATS.length && (
        <div className="p-4 rounded-2xl bg-emerald-100 border-2 border-emerald-400 text-emerald-950 font-extrabold text-center animate-pop-in">
          🎉 {lang === 'en' ? 'Animal Habitat Hero! All 8 matched!' : 'എല്ലാ ജീവികൾക്കും ശരിയായ വീട് കണ്ടെത്തി!'}
        </div>
      )}
    </div>
  );
};

// 7. FESTIVAL DETECTIVE
export const FestivalDetectiveGame: React.FC = () => {
  const { lang, t, winMiniGame } = useApp();
  const [idx, setIdx] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const target = FESTIVALS[idx];
  const options = React.useMemo(() => {
    const others = FESTIVALS.filter((f) => f.id !== target.id).slice(0, 3);
    return [target, ...others].sort((a, b) => a.name.en.localeCompare(b.name.en));
  }, [target]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-900 font-extrabold text-xs">
          {lang === 'en' ? `Festival ${idx + 1} / ${FESTIVALS.length}` : `ഉത്സവം ${idx + 1} / ${FESTIVALS.length}`}
        </span>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs">
            ⭐ {score}
          </span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setIdx(0);
              setChoice(null);
              setScore(0);
            }}
            className="clay-btn bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-700 cursor-pointer"
          >
            {t(APP_TEXT.restartBtn)}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        <FestivalSvg id={target.id} className="w-full h-48" />
        <div className="space-y-3">
          <p className="font-bold text-slate-800 text-sm">
            🎉 {target.clothesAndFun[lang]} • 🍛 {target.traditionalFood[lang]}
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {options.map((opt, i) => {
              const isCorrect = opt.id === target.id;
              let cls = 'bg-purple-50 border-purple-200 text-slate-800 hover:bg-purple-100';
              if (choice !== null) {
                if (isCorrect) cls = 'bg-emerald-500 border-emerald-600 text-white';
                else if (choice === i) cls = 'bg-rose-400 border-rose-500 text-white';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    if (choice !== null) return;
                    setChoice(i);
                    if (isCorrect) {
                      soundEngine.playCorrect();
                      const next = score + 20;
                      setScore(next);
                      if (next >= 60) winMiniGame('festival-detective', 3);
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
          {choice !== null && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setChoice(null);
                setIdx((n) => (n + 1) % FESTIVALS.length);
              }}
              className="clay-btn bg-purple-500 text-white px-4 py-2 text-xs font-extrabold cursor-pointer"
            >
              {lang === 'en' ? 'Next Festival →' : 'അടുത്തത് →'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// 8. NATURE TREASURE HUNT
export const NatureTreasureHuntGame: React.FC = () => {
  const { lang, t, winMiniGame } = useApp();
  const [found, setFound] = useState<string[]>([]);
  const [hintOn, setHintOn] = useState(false);

  const handleFind = (id: string) => {
    if (found.includes(id)) return;
    soundEngine.playCorrect();
    const next = [...found, id];
    setFound(next);
    if (next.length === NATURE_TREASURE_OBJECTS.length) {
      winMiniGame('nature-treasure', 4);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="px-3 py-1 rounded-full bg-lime-100 text-lime-900 font-extrabold text-xs">
          🔎 {lang === 'en' ? `Treasures Found: ${found.length} / ${NATURE_TREASURE_OBJECTS.length}` : `കണ്ടെത്തിയവ: ${found.length} / ${NATURE_TREASURE_OBJECTS.length}`}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setHintOn((v) => !v);
            }}
            className="clay-btn bg-amber-200 text-amber-950 px-3 py-1.5 text-xs font-extrabold cursor-pointer flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t(APP_TEXT.hintBtn)}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setFound([]);
              setHintOn(false);
            }}
            className="clay-btn bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-700 cursor-pointer"
          >
            {t(APP_TEXT.restartBtn)}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {NATURE_TREASURE_OBJECTS.map((item) => {
          const isFound = found.includes(item.id);
          return (
            <div
              key={item.id}
              className={`rounded-xl border px-3 py-2 text-xs font-bold flex items-center gap-1.5 ${
                isFound ? 'bg-emerald-100 border-emerald-400 text-emerald-900' : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              <CheckCircle2 className={`w-4 h-4 shrink-0 ${isFound ? 'text-emerald-600' : 'text-slate-300'}`} />
              <span>{item.name[lang]}</span>
            </div>
          );
        })}
      </div>

      {hintOn && (
        <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-950">
          💡{' '}
          {NATURE_TREASURE_OBJECTS.find((x) => !found.includes(x.id))?.clue[lang] ||
            (lang === 'en' ? 'All found!' : 'എല്ലാം കണ്ടെത്തി!')}
        </div>
      )}

      <div className="rounded-3xl overflow-hidden border-4 border-emerald-200">
        <svg viewBox="0 0 800 400" className="w-full h-auto block bg-sky-200">
          <rect width="800" height="400" fill="#bae6fd" />
          <path d="M 0 250 Q 190 110 420 210 Q 610 110 800 230 L 800 400 L 0 400 Z" fill="#4ade80" />
          <path d="M 0 305 Q 320 265 800 305 L 800 400 L 0 400 Z" fill="#22c55e" />
          <ellipse cx="360" cy="345" rx="180" ry="42" fill="#38bdf8" />
          <rect x="155" y="120" width="26" height="150" fill="#78350f" />
          <circle cx="168" cy="110" r="64" fill="#15803d" />

          {/* Sun */}
          <g transform="translate(672, 72)" className="cursor-pointer" onClick={() => handleFind('sun')}>
            <circle cx="0" cy="0" r="36" fill="#facc15" stroke={found.includes('sun') ? '#16a34a' : '#eab308'} strokeWidth="4" />
          </g>
          {/* Hornbill */}
          <g transform="translate(175, 126)" className="cursor-pointer" onClick={() => handleFind('hornbill')}>
            <ellipse cx="0" cy="0" rx="18" ry="12" fill="#1e293b" />
            <polygon points="12,-8 36,-4 14,4" fill="#facc15" />
          </g>
          {/* Waterfall */}
          <g transform="translate(415, 180)" className="cursor-pointer" onClick={() => handleFind('waterfall')}>
            <path d="M -20 -10 Q 0 50 -8 125 L 34 125 Q 28 50 22 -10 Z" fill="#0ea5e9" stroke="#e0f2fe" strokeWidth="4" />
          </g>
          {/* Elephant */}
          <g transform="translate(575, 275)" className="cursor-pointer" onClick={() => handleFind('elephant')}>
            <ellipse cx="0" cy="0" rx="32" ry="22" fill="#64748b" />
            <circle cx="-24" cy="-8" r="16" fill="#64748b" />
            <path d="M -38 -4 Q -50 12 -40 24" fill="none" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
          </g>
          {/* Butterfly */}
          <g transform="translate(115, 285)" className="cursor-pointer" onClick={() => handleFind('butterfly')}>
            <ellipse cx="-10" cy="-6" rx="12" ry="9" fill="#ec4899" />
            <ellipse cx="10" cy="-6" rx="12" ry="9" fill="#ec4899" />
            <rect x="-2" y="-10" width="4" height="20" rx="2" fill="#0f172a" />
          </g>
          {/* Lotus */}
          <g transform="translate(335, 330)" className="cursor-pointer" onClick={() => handleFind('lotus')}>
            <ellipse cx="0" cy="14" rx="26" ry="7" fill="#16a34a" />
            <path d="M 0 -16 Q 18 0 0 14 Q -18 0 0 -16 Z" fill="#f472b6" />
          </g>
        </svg>
      </div>

      {found.length === NATURE_TREASURE_OBJECTS.length && (
        <div className="p-4 rounded-2xl bg-emerald-100 border-2 border-emerald-400 text-emerald-950 font-extrabold text-center animate-pop-in">
          🎉 {lang === 'en' ? 'Nature Treasure Hunter! All 6 hidden wonders found!' : 'പ്രകൃതിയിലെ 6 നിധികളും കണ്ടെത്തി!'}
        </div>
      )}
    </div>
  );
};
