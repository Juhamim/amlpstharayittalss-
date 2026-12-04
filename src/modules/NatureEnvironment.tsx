import React, { useState } from 'react';
import { RotateCcw, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  ANIMAL_HABITATS,
  ECO_SCENARIOS,
  HABITATS,
  HabitatId,
  NATURE_TOPICS,
  NATURE_TREASURE_OBJECTS,
  WASTE_BINS,
  WASTE_ITEMS,
  WasteBinType,
} from '../data/natureData';
import { AnimalSvg } from '../components/illustrations/WorldCultureSvg';
import { RealPhoto } from '../components/RealPhoto';
import { ChinnuMascot } from '../components/ChinnuMascot';
import { soundEngine } from '../utils/audioEngine';
import { APP_TEXT } from '../data/translations';

export const NatureEnvironment: React.FC = () => {
  const { lang, t, awardStars } = useApp();
  const [tab, setTab] = useState<'topics' | 'planet' | 'habitats' | 'detective' | 'clean'>('topics');

  const [ecoDecisions, setEcoDecisions] = useState<Record<string, boolean>>({});
  const [selectedAnimalId, setSelectedAnimalId] = useState<string>(ANIMAL_HABITATS[0].id);
  const [matchedAnimals, setMatchedAnimals] = useState<string[]>([]);
  const [habitatFeedback, setHabitatFeedback] = useState<'correct' | 'wrong' | null>(null);

  const [foundObjects, setFoundObjects] = useState<string[]>([]);

  const [selectedWasteId, setSelectedWasteId] = useState<string>(WASTE_ITEMS[0].id);
  const [sortedWaste, setSortedWaste] = useState<string[]>([]);
  const [wasteFeedback, setWasteFeedback] = useState<'correct' | 'wrong' | null>(null);

  const treasurePhotoKey: Record<string, string> = {
    sun: 'nature-sun',
    hornbill: 'nature-hornbill',
    waterfall: 'nature-scene',
    elephant: 'animal-elephant',
    butterfly: 'nature-butterfly',
    lotus: 'lotus',
  };

  const handleEcoChoice = (id: string, userSaysGood: boolean, actualGood: boolean) => {
    const right = userSaysGood === actualGood;
    if (right) {
      soundEngine.playCorrect();
      const next = { ...ecoDecisions, [id]: true };
      setEcoDecisions(next);
      if (Object.values(next).filter(Boolean).length >= 4) {
        awardStars(3, 'save-planet', 35);
      } else {
        awardStars(1, undefined, 10);
      }
    } else {
      soundEngine.playIncorrect();
      setEcoDecisions((prev) => ({ ...prev, [id]: false }));
    }
  };

  const handleHabitatDrop = (habitat: HabitatId) => {
    const animal = ANIMAL_HABITATS.find((a) => a.id === selectedAnimalId);
    if (!animal || matchedAnimals.includes(animal.id)) return;
    if (animal.habitat === habitat) {
      soundEngine.playSnap();
      const next = [...matchedAnimals, animal.id];
      setMatchedAnimals(next);
      setHabitatFeedback('correct');
      const nextUnmatched = ANIMAL_HABITATS.find((a) => !next.includes(a.id));
      if (nextUnmatched) setSelectedAnimalId(nextUnmatched.id);
      if (next.length === ANIMAL_HABITATS.length) {
        awardStars(4, 'animal-habitat', 40);
      } else {
        awardStars(1, undefined, 10);
      }
    } else {
      soundEngine.playIncorrect();
      setHabitatFeedback('wrong');
    }
  };

  const handleWasteSort = (bin: WasteBinType, itemIdOverride?: string) => {
    const targetId = itemIdOverride || selectedWasteId;
    const item = WASTE_ITEMS.find((w) => w.id === targetId);
    if (!item || sortedWaste.includes(item.id)) return;

    if (item.bin === bin) {
      soundEngine.playSnap();
      const next = [...sortedWaste, item.id];
      setSortedWaste(next);
      setWasteFeedback('correct');
      const nextItem = WASTE_ITEMS.find((w) => !next.includes(w.id));
      if (nextItem) setSelectedWasteId(nextItem.id);
      if (next.length === WASTE_ITEMS.length) {
        awardStars(4, 'clean-earth', 45);
      } else {
        awardStars(1, undefined, 10);
      }
    } else {
      soundEngine.playIncorrect();
      setWasteFeedback('wrong');
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="clay-card bg-gradient-to-r from-green-700 to-emerald-700 text-white p-6">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold">
          🌳 {lang === 'en' ? 'Nature and Environment' : 'പ്രകൃതിയും പരിസ്ഥിതിയും'}
        </h1>
        <p className={`text-emerald-50 font-semibold mt-1 ${lang === 'ml' ? 'font-ml' : ''}`}>
          {lang === 'en'
            ? 'Explore Kerala’s green forests & rivers, match habitats, spot hidden nature, and sort waste cleanly!'
            : 'കേരളത്തിലെ കാടുകളും പുഴകളും അറിയാം, മൃഗങ്ങളുടെ വാസസ്ഥലം കണ്ടെത്താം, മാലിന്യം വേർതിരിക്കാം!'}
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          {[
            { id: 'topics', label: { en: 'Nature World', ml: '⛰️ പ്രകൃതി പാഠങ്ങൾ' } },
            { id: 'planet', label: { en: 'Save Our Planet', ml: '🌍 ഭൂമിയെ കാക്കാം' } },
            { id: 'habitats', label: { en: 'Animal Habitats', ml: '🐾 മൃഗങ്ങളുടെ വീട്' } },
            { id: 'detective', label: { en: 'Nature Detective', ml: '🔎 പ്രകൃതി നിരീക്ഷണം' } },
            { id: 'clean', label: { en: 'Clean Earth Bins', ml: '♻️ ശുചിത്വ വേർതിരിക്കൽ' } },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setTab(btn.id as typeof tab);
              }}
              className={`clay-btn px-3.5 py-2 text-xs sm:text-sm font-extrabold cursor-pointer ${
                tab === btn.id ? 'bg-white text-emerald-950' : 'bg-white/20 text-white'
              }`}
            >
              {btn.label[lang]}
            </button>
          ))}
        </div>
      </div>

      <ChinnuMascot
        mood={
          habitatFeedback === 'correct' || wasteFeedback === 'correct'
            ? 'celebrate'
            : habitatFeedback === 'wrong' || wasteFeedback === 'wrong'
              ? 'encourage'
              : 'wave'
        }
        message={
          habitatFeedback === 'wrong' || wasteFeedback === 'wrong'
            ? APP_TEXT.incorrectFeedback
            : {
                en: 'Nature gives us clean air, sweet water, and wonderful wildlife! Try all 4 eco activities above!',
                ml: 'ശുദ്ധവായുവും കുടിവെള്ളവും വന്യജീവികളും പ്രകൃതിയുടെ സമ്മാനമാണ്! മുകളിലുള്ള എല്ലാ കളികളും കളിക്കൂ!',
              }
        }
      />

      {tab === 'topics' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {NATURE_TOPICS.map((tp) => (
            <div key={tp.id} className="clay-card bg-white overflow-hidden">
              <RealPhoto srcKey={tp.illustrationId} alt={tp.title[lang]} className="w-full h-44 rounded-none" />
              <div className="p-5 space-y-2.5">
                <div className={`inline-block px-3.5 py-1 rounded-full bg-gradient-to-r ${tp.color} text-white font-extrabold text-xs`}>
                  {tp.title[lang]}
                </div>
                <p className={`text-slate-800 font-bold text-sm sm:text-base ${lang === 'ml' ? 'font-ml' : ''}`}>
                  {tp.summary[lang]}
                </p>
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-bold text-emerald-900">
                  🌴 {tp.keralaNote[lang]}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'planet' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ECO_SCENARIOS.map((sc) => {
            const decided = ecoDecisions[sc.id];
            return (
              <div key={sc.id} className="clay-card bg-white p-5 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{sc.icon}</span>
                  <h3 className={`font-extrabold text-slate-800 text-base ${lang === 'ml' ? 'font-ml' : ''}`}>
                    {sc.action[lang]}
                  </h3>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleEcoChoice(sc.id, true, sc.isEcoFriendly)}
                    className="clay-btn flex-1 bg-emerald-600 text-white py-2 text-xs font-extrabold cursor-pointer"
                  >
                    👍 {lang === 'en' ? 'Eco-Friendly!' : 'നല്ല ശീലം!'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEcoChoice(sc.id, false, sc.isEcoFriendly)}
                    className="clay-btn flex-1 bg-rose-600 text-white py-2 text-xs font-extrabold cursor-pointer"
                  >
                    👎 {lang === 'en' ? 'Harms Nature' : 'ദോഷകരം'}
                  </button>
                </div>
                {decided !== undefined && (
                  <div
                    className={`p-2.5 rounded-xl text-xs font-bold ${
                      decided ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {decided ? '🌟 ' : '💡 '}
                    {sc.feedback[lang]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === 'habitats' && (
        <div className="clay-card bg-white p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-extrabold text-slate-800">
              🐾 {lang === 'en' ? 'Match Each Animal to Its Home (Drag or Tap!)' : 'മൃഗങ്ങളെ അവയുടെ വാസസ്ഥലത്തേക്ക് ചേർക്കൂ!'}
            </h2>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setMatchedAnimals([]);
                setSelectedAnimalId(ANIMAL_HABITATS[0].id);
                setHabitatFeedback(null);
              }}
              className="clay-btn bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-700 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t(APP_TEXT.restartBtn)}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {ANIMAL_HABITATS.map((animal) => {
              const done = matchedAnimals.includes(animal.id);
              const selected = selectedAnimalId === animal.id && !done;
              return (
                <button
                  key={animal.id}
                  type="button"
                  draggable={!done}
                  onDragStart={() => setSelectedAnimalId(animal.id)}
                  onClick={() => {
                    soundEngine.playTap();
                    setSelectedAnimalId(animal.id);
                    setHabitatFeedback(null);
                  }}
                  disabled={done}
                  className={`rounded-2xl border-2 p-2.5 flex flex-col items-center gap-1.5 cursor-pointer transition ${
                    done
                      ? 'bg-emerald-50 border-emerald-400 opacity-65'
                      : selected
                        ? 'bg-amber-100 border-amber-500 scale-105 shadow-md'
                        : 'bg-sky-50 border-sky-200 hover:bg-sky-100'
                  }`}
                >
                  <AnimalSvg id={animal.id} className="w-full h-24" />
                  <span className="font-extrabold text-xs text-slate-800">{animal.name[lang]}</span>
                  {done && <span className="text-[10px] font-black text-emerald-700">✓ {lang === 'en' ? 'Matched' : 'ശരി'}</span>}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {HABITATS.map((hab) => (
              <div
                key={hab.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleHabitatDrop(hab.id)}
                onClick={() => handleHabitatDrop(hab.id)}
                role="button"
                tabIndex={0}
                className={`clay-card ${hab.color} text-white p-4 text-center cursor-pointer`}
              >
                <div className="font-extrabold text-sm sm:text-base">{hab.label[lang]}</div>
                <div className="text-[11px] opacity-90">
                  {lang === 'en' ? 'Drop / Tap Here' : 'ഇവിടെ തൊടുക'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'detective' && (
        <div className="clay-card bg-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-extrabold text-slate-800">
              🔎 {lang === 'en' ? `Nature Detective (${foundObjects.length}/${NATURE_TREASURE_OBJECTS.length} Found)` : `പ്രകൃതി നിരീക്ഷണം (${foundObjects.length}/${NATURE_TREASURE_OBJECTS.length})`}
            </h2>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setFoundObjects([]);
              }}
              className="clay-btn bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-700 cursor-pointer"
            >
              {t(APP_TEXT.restartBtn)}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {NATURE_TREASURE_OBJECTS.map((obj) => {
              const found = foundObjects.includes(obj.id);
              return (
                <div
                  key={obj.id}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold flex items-center gap-1.5 ${
                    found ? 'bg-emerald-100 border-emerald-400 text-emerald-900' : 'bg-amber-50 border-amber-200 text-slate-700'
                  }`}
                >
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${found ? 'text-emerald-600' : 'text-slate-300'}`} />
                  <span>{obj.name[lang]}</span>
                </div>
              );
            })}
          </div>

          {/* Real Nature Landscape Photograph with Realistic Photo Hotspots */}
          <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-300 shadow-lg min-h-[340px] sm:min-h-[400px]">
            <img
              src="./images/nature-scene.jpg"
              alt={lang === 'en' ? 'Kerala Nature Scene' : 'കേരളത്തിലെ പ്രകൃതിദൃശ്യം'}
              className="w-full h-[360px] sm:h-[420px] object-cover"
            />
            <div className="absolute inset-0 bg-slate-900/15" />

            {NATURE_TREASURE_OBJECTS.map((obj) => {
              const isFound = foundObjects.includes(obj.id);
              return (
                <button
                  key={obj.id}
                  type="button"
                  title={obj.clue[lang]}
                  onClick={() => {
                    if (!isFound) {
                      soundEngine.playCorrect();
                      const next = [...foundObjects, obj.id];
                      setFoundObjects(next);
                      awardStars(1, next.length === NATURE_TREASURE_OBJECTS.length ? 'nature-detective' : undefined, 15);
                    }
                  }}
                  style={{ left: `${obj.xPercent}%`, top: `${obj.yPercent}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-1 transition cursor-pointer shadow-lg ${
                    isFound
                      ? 'ring-4 ring-emerald-400 bg-emerald-500 scale-110'
                      : 'ring-2 ring-white bg-white/90 hover:scale-115'
                  }`}
                >
                  <img
                    src={`./images/${treasurePhotoKey[obj.id]}.jpg`}
                    alt={obj.name[lang]}
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'clean' && (
        <div className="clay-card bg-white p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-extrabold text-slate-800">
              ♻️ {lang === 'en' ? 'Clean Earth Challenge: Sort Waste Into the Right Bin!' : 'ശുചിത്വ വെല്ലുവിളി: മാലിന്യങ്ങൾ ശരിയായ ബിന്നിലേക്ക് ഇടുക!'}
            </h2>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setSortedWaste([]);
                setSelectedWasteId(WASTE_ITEMS[0].id);
                setWasteFeedback(null);
              }}
              className="clay-btn bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-700 cursor-pointer"
            >
              {t(APP_TEXT.restartBtn)}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {WASTE_ITEMS.map((item) => {
              const done = sortedWaste.includes(item.id);
              const selected = selectedWasteId === item.id && !done;
              return (
                <button
                  key={item.id}
                  type="button"
                  draggable={!done}
                  onDragStart={() => setSelectedWasteId(item.id)}
                  onClick={() => {
                    soundEngine.playTap();
                    setSelectedWasteId(item.id);
                    setWasteFeedback(null);
                  }}
                  disabled={done}
                  className={`rounded-2xl border-2 p-3 flex flex-col items-center gap-1 cursor-pointer transition ${
                    done
                      ? 'bg-emerald-50 border-emerald-400 opacity-60'
                      : selected
                        ? 'bg-amber-100 border-amber-500 scale-105 shadow-md'
                        : 'bg-white border-slate-200 hover:bg-sky-50'
                  }`}
                >
                  <span className="text-3xl">{item.icon}</span>
                  <span className="font-extrabold text-xs text-slate-800 text-center">{item.name[lang]}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {WASTE_BINS.map((bin) => (
              <div
                key={bin.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleWasteSort(bin.id)}
                onClick={() => handleWasteSort(bin.id)}
                role="button"
                tabIndex={0}
                className={`clay-card bg-gradient-to-br ${bin.color} text-white p-5 text-center cursor-pointer space-y-1`}
              >
                <div className="text-3xl">🗑️</div>
                <div className="font-extrabold text-sm sm:text-base">{bin.label[lang]}</div>
                <div className="text-xs opacity-90">{bin.hint[lang]}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
