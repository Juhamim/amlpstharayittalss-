import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  COMMUNICATION_ITEMS,
  TRANSPORT_CATEGORIES,
  TransportCategory,
  VEHICLES,
} from '../data/transportData';
import { VehicleSvg } from '../components/illustrations/WorldCultureSvg';
import { ChinnuMascot } from '../components/ChinnuMascot';
import { soundEngine } from '../utils/audioEngine';
import { APP_TEXT } from '../data/translations';

export const TransportCommunication: React.FC = () => {
  const { lang, t, awardStars } = useApp();
  const [tab, setTab] = useState<'vehicles' | 'comm' | 'sort'>('vehicles');
  const [movingVehicleId, setMovingVehicleId] = useState<string | null>(null);

  // Where Does It Belong? sorting mini-game
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(VEHICLES[0].id);
  const [sortedIds, setSortedIds] = useState<string[]>([]);
  const [sortFeedback, setSortFeedback] = useState<'correct' | 'wrong' | null>(null);

  const handleSortDrop = (cat: TransportCategory) => {
    const v = VEHICLES.find((item) => item.id === selectedVehicleId);
    if (!v || sortedIds.includes(v.id)) return;
    if (v.category === cat) {
      soundEngine.playSnap();
      const next = [...sortedIds, v.id];
      setSortedIds(next);
      setSortFeedback('correct');
      const nextItem = VEHICLES.find((item) => !next.includes(item.id));
      if (nextItem) setSelectedVehicleId(nextItem.id);
      if (next.length === VEHICLES.length) {
        awardStars(4, 'transport-sort', 40);
      } else {
        awardStars(1, undefined, 10);
      }
    } else {
      soundEngine.playIncorrect();
      setSortFeedback('wrong');
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="clay-card bg-gradient-to-r from-cyan-500 to-teal-600 text-white p-6">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold">
          🚂 {lang === 'en' ? 'Transport & Communication – ഗതാഗതവും വാർത്താവിനിമയവും' : 'ഗതാഗതവും വാർത്താവിനിമയവും'}
        </h1>
        <p className={`text-cyan-50 font-semibold mt-1 ${lang === 'ml' ? 'font-ml' : ''}`}>
          {lang === 'en'
            ? 'Watch Road, Rail, Water & Air vehicles zoom, learn how messages travel, and play Where Does It Belong!'
            : 'കര, റെയിൽ, ജല, വ്യോമ വാഹനങ്ങളും കത്ത് മുതൽ ഇന്റർനെറ്റ് വരെയുള്ള വിവരകൈമാറ്റവും പഠിക്കാം!'}
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          {[
            { id: 'vehicles', label: { en: '🚗 Vehicles World (8)', ml: '🚗 വാഹന ലോകം' } },
            { id: 'comm', label: { en: '✉️ Communication (7)', ml: '✉️ വാർത്താവിനിമയം' } },
            { id: 'sort', label: { en: '🎯 Where Does It Belong?', ml: '🎯 വാഹനങ്ങളെ വേർതിരിക്കാം!' } },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setTab(btn.id as typeof tab);
              }}
              className={`clay-btn px-4 py-2 text-xs sm:text-sm font-extrabold cursor-pointer ${
                tab === btn.id ? 'bg-white text-teal-900' : 'bg-white/25 text-white'
              }`}
            >
              {btn.label[lang]}
            </button>
          ))}
        </div>
      </div>

      <ChinnuMascot
        mood={
          tab === 'sort' && sortFeedback === 'correct'
            ? 'celebrate'
            : tab === 'sort' && sortFeedback === 'wrong'
              ? 'encourage'
              : 'wave'
        }
        message={
          tab === 'vehicles'
            ? {
                en: 'Tap any vehicle card to watch it cruise across the screen!',
                ml: 'ഏതെങ്കിലും വാഹനത്തിൽ തൊട്ട് അത് ഓടുന്നതും പറക്കുന്നതും കാണൂ!',
              }
            : tab === 'comm'
              ? {
                  en: 'From paper letters to fast Internet—see how people share messages across distances!',
                  ml: 'കത്തുകൾ മുതൽ ഇന്റർനെറ്റ് വരെ സന്ദേശങ്ങൾ അയക്കുന്ന വിവിധ മാർഗ്ഗങ്ങൾ കാണൂ!',
                }
              : sortFeedback === 'correct'
                ? APP_TEXT.correctFeedback
                : sortFeedback === 'wrong'
                  ? APP_TEXT.incorrectFeedback
                  : {
                      en: 'Select or drag each vehicle into Road, Rail, Water, or Air!',
                      ml: 'ഓരോ വാഹനവും റോഡ്, റെയിൽ, ജലം, വായു എന്നിവയിൽ ഏതിലാണെന്ന് തൊട്ട് വേർതിരിക്കൂ!',
                    }
        }
      />

      {tab === 'vehicles' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VEHICLES.map((v) => {
            const cat = TRANSPORT_CATEGORIES.find((c) => c.id === v.category);
            const moving = movingVehicleId === v.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setMovingVehicleId(v.id);
                  awardStars(1, `vehicle-${v.id}`, 5);
                }}
                className="clay-card bg-white p-4 text-left space-y-2.5 cursor-pointer overflow-hidden"
              >
                <div className={`rounded-2xl ${cat?.bg || 'bg-sky-50'} p-3 flex justify-center`}>
                  <div className={moving ? 'animate-vehicle-cruise' : ''}>
                    <VehicleSvg id={v.id} className="w-28 h-20" />
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full bg-gradient-to-r ${cat?.color} text-white text-[10px] font-black`}>
                    {cat?.label[lang]}
                  </span>
                  <span className="text-[11px] font-bold text-slate-500">{v.speedLabel[lang]}</span>
                </div>
                <h2 className="font-display text-xl font-extrabold text-slate-800">{v.name[lang]}</h2>
                <p className={`text-xs font-semibold text-slate-600 ${lang === 'ml' ? 'font-ml' : ''}`}>
                  {v.fact[lang]}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {tab === 'comm' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {COMMUNICATION_ITEMS.map((c) => {
            const iconMap: Record<string, string> = {
              letter: '✉️',
              newspaper: '📰',
              telephone: '☎️',
              radio: '📻',
              television: '📺',
              mobile: '📱',
              internet: '🌐',
            };
            return (
              <div key={c.id} className="clay-card bg-white p-5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="w-14 h-14 rounded-2xl bg-cyan-50 border-2 border-cyan-200 flex items-center justify-center text-3xl">
                    {iconMap[c.id]}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-900 font-extrabold text-xs">
                    #{c.order} • {c.era[lang]}
                  </span>
                </div>
                <h2 className="font-display text-xl font-extrabold text-slate-800">{c.name[lang]}</h2>
                <p className={`text-xs sm:text-sm text-slate-600 font-semibold ${lang === 'ml' ? 'font-ml' : ''}`}>
                  {c.description[lang]}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'sort' && (
        <div className="clay-card bg-white p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-extrabold text-slate-800">
              🎯 {lang === 'en' ? 'Where Does It Belong? (Drag or Tap-to-Sort)' : 'ഏത് വിഭാഗത്തിലാണ്? (വലിച്ചിടുകയോ തൊടുകയോ ചെയ്യുക)'}
            </h2>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setSortedIds([]);
                setSelectedVehicleId(VEHICLES[0].id);
                setSortFeedback(null);
              }}
              className="clay-btn bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-700 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t(APP_TEXT.restartBtn)}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {VEHICLES.map((v) => {
              const done = sortedIds.includes(v.id);
              const selected = selectedVehicleId === v.id && !done;
              return (
                <button
                  key={v.id}
                  type="button"
                  draggable={!done}
                  onDragStart={() => setSelectedVehicleId(v.id)}
                  onClick={() => {
                    soundEngine.playTap();
                    setSelectedVehicleId(v.id);
                    setSortFeedback(null);
                  }}
                  disabled={done}
                  className={`rounded-2xl border-2 p-2.5 flex flex-col items-center gap-1 cursor-pointer transition ${
                    done
                      ? 'bg-emerald-50 border-emerald-400 opacity-55'
                      : selected
                        ? 'bg-amber-100 border-amber-500 scale-105 shadow-md'
                        : 'bg-sky-50 border-sky-200 hover:bg-sky-100'
                  }`}
                >
                  <VehicleSvg id={v.id} className="w-20 h-14" />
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
                onDrop={() => handleSortDrop(cat.id)}
                onClick={() => handleSortDrop(cat.id)}
                role="button"
                tabIndex={0}
                className={`clay-card bg-gradient-to-br ${cat.color} text-white p-4 text-center cursor-pointer space-y-1`}
              >
                <div className="text-2xl">
                  {cat.id === 'road' ? '🛣️' : cat.id === 'rail' ? '🛤️' : cat.id === 'water' ? '🌊' : '☁️'}
                </div>
                <div className="font-extrabold text-sm sm:text-base">{cat.label[lang]}</div>
                <div className="text-[11px] opacity-90">
                  {lang === 'en' ? 'Tap or Drop Vehicle' : 'ഇവിടെ ഇടുക'}
                </div>
              </div>
            ))}
          </div>

          {sortedIds.length === VEHICLES.length && (
            <div className="p-4 rounded-2xl bg-emerald-100 border-2 border-emerald-400 text-emerald-950 font-extrabold text-center">
              🎉 {lang === 'en' ? 'Super! You sorted all 8 vehicles accurately!' : 'അടിപൊളി! 8 വാഹനങ്ങളും ശരിയായി വേർതിരിച്ചു!'}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
