import React, { useState } from 'react';
import { RotateCcw, HelpCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INDIA_MAP_PUZZLE_PIECES, KERALA_MAP_PUZZLE_PIECES } from '../data/miniGamesData';
import { KERALA_DISTRICTS } from '../data/keralaDistricts';
import { INDIA_MONUMENTS } from '../data/indiaData';
import { COMMUNITY_HELPERS } from '../data/helpersData';
import { KeralaSvgMap } from '../components/KeralaSvgMap';
import { IndiaIllustrationSvg } from '../components/illustrations/LandmarkMonumentSvg';
import { HelperSvg, ToolSvg } from '../components/illustrations/HelpersToolsSvg';
import { soundEngine } from '../utils/audioEngine';
import { APP_TEXT } from '../data/translations';

// 1. MAP PUZZLE (KERALA & INDIA)
export const MapPuzzleGame: React.FC = () => {
  const { lang, t, winMiniGame } = useApp();
  const [mapMode, setMapMode] = useState<'kerala' | 'india'>('kerala');
  const pieces = mapMode === 'kerala' ? KERALA_MAP_PUZZLE_PIECES : INDIA_MAP_PUZZLE_PIECES;

  const [selectedPieceId, setSelectedPieceId] = useState<string>(pieces[0].id);
  const [placedSlots, setPlacedSlots] = useState<Record<number, string>>({});
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);

  const shuffledPieces = React.useMemo(
    () => [...pieces].sort((a, b) => b.id.localeCompare(a.id)),
    [pieces]
  );

  const reset = (newMode?: 'kerala' | 'india') => {
    const activeList = (newMode || mapMode) === 'kerala' ? KERALA_MAP_PUZZLE_PIECES : INDIA_MAP_PUZZLE_PIECES;
    setPlacedSlots({});
    setSelectedPieceId(activeList[0].id);
    setFeedback(null);
    setScore(0);
  };

  const handlePlaceInSlot = (slotIdx: number, pieceIdOverride?: string) => {
    const activeId = pieceIdOverride || selectedPieceId;
    const piece = pieces.find((p) => p.id === activeId);
    if (!piece || placedSlots[slotIdx]) return;

    if (piece.slotIndex === slotIdx) {
      soundEngine.playSnap();
      const nextSlots = { ...placedSlots, [slotIdx]: piece.id };
      setPlacedSlots(nextSlots);
      setScore((s) => s + 20);
      setFeedback('correct');
      const remaining = pieces.find((p) => !Object.values(nextSlots).includes(p.id));
      if (remaining) setSelectedPieceId(remaining.id);
      if (Object.keys(nextSlots).length === pieces.length) {
        winMiniGame('map-puzzle', 4);
      }
    } else {
      soundEngine.playIncorrect();
      setFeedback('wrong');
    }
  };

  const slotLabels =
    mapMode === 'kerala'
      ? [
          { en: 'Top Slot (North)', ml: 'മുകൾ ഭാഗം (വടക്ക്)' },
          { en: 'Upper-Mid Slot', ml: 'മധ്യ-വടക്ക് ഭാഗം' },
          { en: 'Lower-Mid Slot', ml: 'കായൽ മേഖല ഭാഗം' },
          { en: 'Bottom Slot (South Capital)', ml: 'താഴെ ഭാഗം (തെക്ക്)' },
        ]
      : [
          { en: 'Top Crown (North)', ml: 'വടക്ക് (മുകൾഭാഗം)' },
          { en: 'Left Side (West)', ml: 'പടിഞ്ഞാറ് (ഇടതുഭാഗം)' },
          { en: 'Right Side (East)', ml: 'കിഴക്ക് (വലതുഭാഗം)' },
          { en: 'Bottom Tip (South)', ml: 'തെക്ക് (താഴെ ഭാഗം)' },
        ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setMapMode('kerala');
              reset('kerala');
            }}
            className={`clay-btn px-4 py-2 text-xs font-extrabold cursor-pointer ${
              mapMode === 'kerala' ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            🌴 {lang === 'en' ? 'Kerala Puzzle' : 'കേരള പസിൽ'}
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setMapMode('india');
              reset('india');
            }}
            className={`clay-btn px-4 py-2 text-xs font-extrabold cursor-pointer ${
              mapMode === 'india' ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            🇮🇳 {lang === 'en' ? 'India Puzzle' : 'ഇന്ത്യ പസിൽ'}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs">
            ⭐ {lang === 'en' ? `Score: ${score}` : `സ്കോർ: ${score}`}
          </span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              reset();
            }}
            className="clay-btn bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-700 flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t(APP_TEXT.restartBtn)}</span>
          </button>
        </div>
      </div>

      <p className="text-sm font-bold text-slate-700">
        {lang === 'en'
          ? 'Drag a map piece OR tap a piece below, then tap its matching region slot on the map frame!'
          : 'താഴെയുള്ള ഭൂപട ഭാഗം തൊടുകയോ വലിച്ചിടുകയോ ചെയ്ത് ശരിയായ സ്ഥാനത്ത് വയ്ക്കുക!'}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Pieces Tray */}
        <div className="space-y-2.5">
          <div className="text-xs font-black uppercase text-sky-800">
            {lang === 'en' ? 'Map Pieces:' : 'ഭൂപട ഭാഗങ്ങൾ:'}
          </div>
          {shuffledPieces.map((p) => {
            const placed = Object.values(placedSlots).includes(p.id);
            const selected = selectedPieceId === p.id && !placed;
            return (
              <button
                key={p.id}
                type="button"
                disabled={placed}
                draggable={!placed}
                onDragStart={() => setSelectedPieceId(p.id)}
                onClick={() => {
                  soundEngine.playTap();
                  setSelectedPieceId(p.id);
                  setFeedback(null);
                }}
                className={`w-full rounded-2xl border-2 p-3.5 text-left transition cursor-pointer ${
                  placed
                    ? 'bg-emerald-50 border-emerald-300 opacity-50'
                    : selected
                      ? `bg-gradient-to-r ${p.color} text-white border-white shadow-lg scale-[1.02]`
                      : 'bg-white border-sky-200 hover:bg-sky-50 text-slate-800'
                }`}
              >
                <div className="font-extrabold text-sm">{p.label[lang]}</div>
                <div className={`text-xs ${selected ? 'text-white/90' : 'text-slate-600'}`}>{p.hint[lang]}</div>
              </button>
            );
          })}
        </div>

        {/* Map Outline Slots */}
        <div className="rounded-3xl bg-sky-100/80 border-4 border-white p-4 space-y-2.5 shadow-inner">
          <div className="text-xs font-black uppercase text-center text-sky-900">
            {mapMode === 'kerala'
              ? lang === 'en'
                ? 'Kerala Outline (North → South)'
                : 'കേരളത്തിന്റെ രൂപരേഖ (വടക്ക് → തെക്ക്)'
              : lang === 'en'
                ? 'India Regional Frame'
                : 'ഇന്ത്യയുടെ രൂപരേഖ'}
          </div>
          <div className={mapMode === 'india' ? 'grid grid-cols-2 gap-2.5' : 'space-y-2.5'}>
            {slotLabels.map((slot, idx) => {
              const placedId = placedSlots[idx];
              const placedPiece = pieces.find((p) => p.id === placedId);
              return (
                <div
                  key={idx}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handlePlaceInSlot(idx)}
                  onClick={() => handlePlaceInSlot(idx)}
                  role="button"
                  tabIndex={0}
                  className={`rounded-2xl border-2 border-dashed p-4 text-center cursor-pointer transition min-h-[72px] flex flex-col items-center justify-center ${
                    placedPiece
                      ? `bg-gradient-to-r ${placedPiece.color} text-white border-solid border-white shadow`
                      : 'bg-white/80 border-sky-400 hover:bg-amber-50 text-slate-700'
                  }`}
                >
                  {placedPiece ? (
                    <>
                      <div className="font-extrabold text-sm">✓ {placedPiece.label[lang]}</div>
                      <div className="text-[11px] opacity-90">{placedPiece.hint[lang]}</div>
                    </>
                  ) : (
                    <div className="font-extrabold text-xs">{slot[lang]}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {feedback === 'wrong' && (
        <div className="p-3 rounded-2xl bg-amber-100 text-amber-950 font-bold text-sm text-center">
          💡 {t(APP_TEXT.incorrectFeedback)}
        </div>
      )}
      {Object.keys(placedSlots).length === pieces.length && (
        <div className="p-4 rounded-2xl bg-emerald-100 border-2 border-emerald-400 text-emerald-950 font-extrabold text-center animate-pop-in">
          🎉 {lang === 'en' ? 'Map Assembled! You earned +4 Stars!' : 'ഭൂപടം ശരിയായി കൂട്ടിയിണക്കി! +4 നക്ഷത്രങ്ങൾ നേടി!'}
        </div>
      )}
    </div>
  );
};

// 2. DISTRICT FINDER
export const DistrictFinderGame: React.FC = () => {
  const { lang, t, winMiniGame } = useApp();
  const [roundIdx, setRoundIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [lastPick, setLastPick] = useState<{ id: string; correct: boolean } | null>(null);
  const [showHint, setShowHint] = useState(false);

  const challengeDistricts = React.useMemo(
    () => [
      KERALA_DISTRICTS[13], // Thiruvananthapuram
      KERALA_DISTRICTS[0],  // Kasaragod
      KERALA_DISTRICTS[8],  // Idukki
      KERALA_DISTRICTS[10], // Alappuzha
      KERALA_DISTRICTS[2],  // Wayanad
      KERALA_DISTRICTS[6],  // Thrissur
      KERALA_DISTRICTS[5],  // Palakkad
      KERALA_DISTRICTS[7],  // Ernakulam
    ],
    []
  );

  const target = challengeDistricts[roundIdx];
  const isFinished = foundIds.length >= challengeDistricts.length;

  const handleDistrictClick = (dist: typeof target) => {
    if (isFinished) return;
    if (dist.id === target.id) {
      soundEngine.playCorrect();
      const nextFound = [...foundIds, dist.id];
      setFoundIds(nextFound);
      setScore((s) => s + 15);
      setLastPick({ id: dist.id, correct: true });
      setShowHint(false);
      if (nextFound.length === challengeDistricts.length) {
        winMiniGame('district-finder', 4);
      } else {
        window.setTimeout(() => {
          setRoundIdx((i) => Math.min(challengeDistricts.length - 1, i + 1));
          setLastPick(null);
        }, 850);
      }
    } else {
      soundEngine.playIncorrect();
      setLastPick({ id: dist.id, correct: false });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs">
          {lang === 'en'
            ? `Target ${Math.min(roundIdx + 1, challengeDistricts.length)} / ${challengeDistricts.length}`
            : `ജില്ല ${Math.min(roundIdx + 1, challengeDistricts.length)} / ${challengeDistricts.length}`}
        </span>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs">
            ⭐ {lang === 'en' ? `Score: ${score}` : `സ്കോർ: ${score}`}
          </span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setRoundIdx(0);
              setScore(0);
              setFoundIds([]);
              setLastPick(null);
              setShowHint(false);
            }}
            className="clay-btn bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-700 flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t(APP_TEXT.restartBtn)}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-5 space-y-3">
          {!isFinished ? (
            <div className="rounded-3xl bg-gradient-to-br from-emerald-50 to-sky-50 border-2 border-emerald-200 p-5 space-y-3">
              <div className="text-xs font-black uppercase text-emerald-700">
                {lang === 'en' ? 'Find This District on the Map:' : 'ഭൂപടത്തിൽ ഈ ജില്ല കണ്ടെത്തൂ:'}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-800">
                📍 {target.name[lang]}
              </h3>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setShowHint((v) => !v);
                }}
                className="clay-btn bg-amber-200 text-amber-950 px-3.5 py-1.5 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
                <span>{t(APP_TEXT.hintBtn)}</span>
              </button>
              {showHint && (
                <div className="p-2.5 rounded-xl bg-white text-xs font-bold text-slate-700">
                  💡{' '}
                  {target.region === 'north'
                    ? lang === 'en'
                      ? 'Look in North Kerala (top part)!'
                      : 'വടക്കൻ കേരളത്തിൽ (മുകൾഭാഗത്ത്) നോക്കൂ!'
                    : target.region === 'central'
                      ? lang === 'en'
                        ? 'Look in Central Kerala (middle part)!'
                        : 'മധ്യ കേരളത്തിൽ നോക്കൂ!'
                      : lang === 'en'
                        ? 'Look in South Kerala (bottom part)!'
                        : 'തെക്കൻ കേരളത്തിൽ (താഴെ ഭാഗത്ത്) നോക്കൂ!'}
                </div>
              )}
              {lastPick && (
                <div
                  className={`p-2.5 rounded-xl text-xs font-extrabold ${
                    lastPick.correct ? 'bg-emerald-500 text-white' : 'bg-rose-100 text-rose-900'
                  }`}
                >
                  {lastPick.correct ? t(APP_TEXT.correctFeedback) : t(APP_TEXT.incorrectFeedback)}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-3xl bg-emerald-100 border-2 border-emerald-400 p-6 text-center space-y-2 animate-pop-in">
              <div className="text-4xl">🏆</div>
              <h3 className="font-display text-2xl font-extrabold text-emerald-950">
                {lang === 'en' ? 'Kerala District Pro!' : 'ജില്ലാ വിദഗ്ധൻ!'}
              </h3>
              <p className="text-sm font-bold text-emerald-800">
                {lang === 'en' ? 'You found all 8 target districts!' : 'എല്ലാ ജില്ലകളും കൃത്യമായി കണ്ടെത്തി!'}
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-7">
          <KeralaSvgMap
            lang={lang}
            selectedDistrictId={lastPick?.id || null}
            visitedDistricts={foundIds}
            onSelectDistrict={handleDistrictClick}
            hideLabels
          />
        </div>
      </div>
    </div>
  );
};

// 3. MONUMENT DETECTIVE
export const MonumentDetectiveGame: React.FC = () => {
  const { lang, t, winMiniGame } = useApp();
  const [idx, setIdx] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const target = INDIA_MONUMENTS[idx];
  const options = React.useMemo(() => {
    const others = INDIA_MONUMENTS.filter((m) => m.id !== target.id).slice(0, 3);
    return [target, ...others].sort((a, b) => a.name.en.localeCompare(b.name.en));
  }, [target]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-900 font-extrabold text-xs">
          {lang === 'en' ? `Case ${idx + 1} / ${INDIA_MONUMENTS.length}` : `കേസ് ${idx + 1} / ${INDIA_MONUMENTS.length}`}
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
        <div className="rounded-2xl bg-slate-50 p-3 border border-slate-200">
          <IndiaIllustrationSvg id={target.illustrationId} className="w-full h-56" />
        </div>
        <div className="space-y-3">
          <div className="text-xs font-black uppercase text-orange-600">
            {lang === 'en' ? 'Detective Clue:' : 'സൂചന:'}
          </div>
          <p className="font-extrabold text-slate-800">{target.clue[lang]}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {options.map((opt, i) => {
              const isCorrect = opt.id === target.id;
              let cls = 'bg-sky-50 border-sky-200 text-slate-800 hover:bg-sky-100';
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
                      if (next >= 60) winMiniGame('monument-detective', 3);
                    } else {
                      soundEngine.playIncorrect();
                    }
                  }}
                  className={`rounded-2xl border-2 p-3 text-left font-extrabold text-sm cursor-pointer transition ${cls}`}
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
                setIdx((n) => (n + 1) % INDIA_MONUMENTS.length);
              }}
              className="clay-btn bg-orange-500 text-white px-4 py-2 text-xs font-extrabold cursor-pointer"
            >
              {lang === 'en' ? 'Next Mystery →' : 'അടുത്തത് →'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// 4. COMMUNITY HELPER MATCH (DRAG & DROP + TAP)
export const HelperMatchGame: React.FC = () => {
  const { lang, t, winMiniGame } = useApp();
  const subset = React.useMemo(() => COMMUNITY_HELPERS.slice(0, 6), []);
  const shuffledTools = React.useMemo(
    () => [...subset].sort((a, b) => a.toolName.en.localeCompare(b.toolName.en)),
    [subset]
  );

  const [selectedHelperId, setSelectedHelperId] = useState<string>(subset[0].id);
  const [matched, setMatched] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [wrongMsg, setWrongMsg] = useState(false);

  const handleMatchTool = (toolOwnerId: string) => {
    if (matched.includes(toolOwnerId)) return;
    if (selectedHelperId === toolOwnerId) {
      soundEngine.playSnap();
      const next = [...matched, toolOwnerId];
      setMatched(next);
      setScore((s) => s + 15);
      setWrongMsg(false);
      const rem = subset.find((h) => !next.includes(h.id));
      if (rem) setSelectedHelperId(rem.id);
      if (next.length === subset.length) {
        winMiniGame('helper-match', 3);
      }
    } else {
      soundEngine.playIncorrect();
      setWrongMsg(true);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-slate-700">
          {lang === 'en'
            ? 'Drag a Helper OR tap a Helper, then tap their matching Tool!'
            : 'സഹായിയെ തൊടുകയോ വലിച്ചിടുകയോ ചെയ്ത് ശരിയായ ഉപകരണവുമായി ചേർക്കൂ!'}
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
              setSelectedHelperId(subset[0].id);
              setScore(0);
              setWrongMsg(false);
            }}
            className="clay-btn bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-700 cursor-pointer"
          >
            {t(APP_TEXT.restartBtn)}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="grid grid-cols-2 gap-2.5">
          {subset.map((h) => {
            const done = matched.includes(h.id);
            const active = selectedHelperId === h.id && !done;
            return (
              <button
                key={h.id}
                type="button"
                disabled={done}
                draggable={!done}
                onDragStart={() => setSelectedHelperId(h.id)}
                onClick={() => {
                  soundEngine.playTap();
                  setSelectedHelperId(h.id);
                  setWrongMsg(false);
                }}
                className={`rounded-2xl border-2 p-2.5 flex flex-col items-center gap-1 cursor-pointer transition ${
                  done
                    ? 'bg-emerald-50 border-emerald-400 opacity-55'
                    : active
                      ? 'bg-rose-100 border-rose-500 scale-105 shadow'
                      : 'bg-white border-slate-200 hover:bg-rose-50'
                }`}
              >
                <HelperSvg id={h.id} className="w-full h-24" />
                <span className="font-extrabold text-xs text-slate-800">{h.name[lang]}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {shuffledTools.map((toolOwner) => {
            const done = matched.includes(toolOwner.id);
            return (
              <div
                key={toolOwner.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleMatchTool(toolOwner.id)}
                onClick={() => handleMatchTool(toolOwner.id)}
                role="button"
                tabIndex={0}
                className={`rounded-2xl border-2 p-2.5 flex flex-col items-center gap-1 cursor-pointer transition ${
                  done
                    ? 'bg-emerald-500 border-emerald-600 text-white'
                    : 'bg-sky-50 border-sky-200 hover:bg-sky-100 text-slate-800'
                }`}
              >
                <ToolSvg id={toolOwner.id} className="w-full h-24" />
                <span className="font-extrabold text-xs text-center">{toolOwner.toolName[lang]}</span>
              </div>
            );
          })}
        </div>
      </div>

      {wrongMsg && (
        <div className="p-2.5 rounded-xl bg-amber-100 text-amber-950 text-xs font-bold text-center">
          {t(APP_TEXT.incorrectFeedback)}
        </div>
      )}
      {matched.length === subset.length && (
        <div className="p-4 rounded-2xl bg-emerald-100 border-2 border-emerald-400 text-emerald-950 font-extrabold text-center animate-pop-in">
          🎉 {lang === 'en' ? 'All 6 Community Helpers Matched!' : 'എല്ലാ സഹായികളെയും ശരിയായി ചേർത്തു!'}
        </div>
      )}
    </div>
  );
};
