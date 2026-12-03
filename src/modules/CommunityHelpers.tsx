import React, { useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COMMUNITY_HELPERS } from '../data/helpersData';
import { HelperSvg, ToolSvg } from '../components/illustrations/HelpersToolsSvg';
import { ChinnuMascot } from '../components/ChinnuMascot';
import { soundEngine } from '../utils/audioEngine';
import { APP_TEXT } from '../data/translations';

export const CommunityHelpers: React.FC = () => {
  const { lang, t, awardStars } = useApp();
  const [mode, setMode] = useState<'meet' | 'play'>('meet');
  const [roundIdx, setRoundIdx] = useState(0);
  const [pickedToolId, setPickedToolId] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const activeHelper = COMMUNITY_HELPERS[roundIdx];

  const options = React.useMemo(() => {
    const others = COMMUNITY_HELPERS.filter((h) => h.id !== activeHelper.id)
      .slice((roundIdx * 3) % 8, ((roundIdx * 3) % 8) + 3);
    const list = [activeHelper, ...others];
    return list.sort((a, b) => a.name.en.localeCompare(b.name.en));
  }, [activeHelper, roundIdx]);

  const handlePickTool = (helperId: string) => {
    if (pickedToolId !== null) return;
    setPickedToolId(helperId);
    if (helperId === activeHelper.id) {
      soundEngine.playCorrect();
      const nextScore = score + 1;
      setScore(nextScore);
      awardStars(2, nextScore >= 4 ? 'helpers-champion' : undefined, 20);
    } else {
      soundEngine.playIncorrect();
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="clay-card bg-gradient-to-r from-rose-400 to-pink-500 text-white p-6">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold">
          👨‍🚒 {lang === 'en' ? 'Community Helpers – നമ്മുടെ സഹായികൾ' : 'നമ്മുടെ സമൂഹത്തിലെ സഹായികൾ'}
        </h1>
        <p className={`text-rose-50 font-semibold mt-1 ${lang === 'ml' ? 'font-ml' : ''}`}>
          {lang === 'en'
            ? 'Meet 12 wonderful helpers in our town and match their tools and workplaces!'
            : 'നമ്മുടെ സമൂഹത്തെ സഹായിക്കുന്ന 12 പേരെ പരിചയപ്പെടാം, അവരുടെ ഉപകരണങ്ങൾ കണ്ടെത്താം!'}
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setMode('meet');
            }}
            className={`clay-btn px-4 py-2 text-xs sm:text-sm font-extrabold cursor-pointer ${
              mode === 'meet' ? 'bg-white text-rose-900' : 'bg-white/25 text-white'
            }`}
          >
            👋 {lang === 'en' ? 'Meet All 12 Helpers' : '12 സഹായികളെ കാണാം'}
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setMode('play');
            }}
            className={`clay-btn px-4 py-2 text-xs sm:text-sm font-extrabold cursor-pointer ${
              mode === 'play' ? 'bg-white text-rose-900' : 'bg-white/25 text-white'
            }`}
          >
            🧰 {lang === 'en' ? 'Play Tool Match Challenge!' : 'ഉപകരണങ്ങൾ കണ്ടെത്തുന്ന കളി!'}
          </button>
        </div>
      </div>

      <ChinnuMascot
        mood={
          mode === 'play' && pickedToolId !== null
            ? pickedToolId === activeHelper.id
              ? 'celebrate'
              : 'encourage'
            : 'wave'
        }
        message={
          mode === 'meet'
            ? {
                en: 'Every helper in our neighborhood makes life better! Tap any card to hear a chime and read their story.',
                ml: 'ഡോക്ടർ മുതൽ കടക്കാരൻ വരെ എല്ലാവരും നമ്മളെ സഹായിക്കുന്നു. കാർഡുകളിൽ തൊട്ടു നോക്കൂ!',
              }
            : pickedToolId === null
              ? {
                  en: `Which tool belongs to the ${activeHelper.name.en}? Pick from the 4 choices below!`,
                  ml: `${activeHelper.name.ml} ഉപയോഗിക്കുന്ന ഉപകരണം താഴെ കൊടുത്തവയിൽ ഏതാണ്?`,
                }
              : pickedToolId === activeHelper.id
                ? APP_TEXT.correctFeedback
                : APP_TEXT.incorrectFeedback
        }
      />

      {mode === 'meet' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {COMMUNITY_HELPERS.map((h) => (
            <button
              key={h.id}
              type="button"
              onClick={() => {
                soundEngine.playTap();
                awardStars(1, `helper-seen-${h.id}`, 5);
              }}
              className="clay-card bg-white p-4 text-left space-y-3 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <HelperSvg id={h.id} className="w-24 h-24 shrink-0" />
                <ToolSvg id={h.id} className="w-16 h-16 shrink-0" />
              </div>
              <div>
                <h2 className="font-display text-xl font-extrabold text-slate-800">{h.name[lang]}</h2>
                <div className="text-xs font-extrabold text-rose-600">
                  🧰 {h.toolName[lang]} • 📍 {h.workplace[lang]}
                </div>
                <p className={`text-xs font-semibold text-slate-600 mt-1.5 leading-snug ${lang === 'ml' ? 'font-ml' : ''}`}>
                  {h.fact[lang]}
                </p>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="clay-card bg-white p-6 max-w-3xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-900 font-extrabold text-xs">
              {lang === 'en' ? `Helper ${roundIdx + 1} of ${COMMUNITY_HELPERS.length}` : `സഹായി ${roundIdx + 1} / ${COMMUNITY_HELPERS.length}`}
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs">
              ⭐ {lang === 'en' ? `Score: ${score}` : `സ്കോർ: ${score}`}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-5 bg-rose-50/70 rounded-3xl p-5 border-2 border-rose-100">
            <HelperSvg id={activeHelper.id} className="w-32 h-32 shrink-0" />
            <div className="text-center sm:text-left space-y-1.5">
              <div className="inline-flex items-center gap-1 text-xs font-black uppercase text-rose-600">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'Find My Tool & Workplace!' : 'എന്റെ ഉപകരണം കണ്ടെത്തൂ!'}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-800">
                {activeHelper.name[lang]}
              </h2>
              <p className="text-xs sm:text-sm font-bold text-slate-600">
                📍 {lang === 'en' ? 'Works at:' : 'ജോലിസ്ഥലം:'} {activeHelper.workplace[lang]}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {options.map((opt) => {
              const isCorrect = opt.id === activeHelper.id;
              const isPicked = pickedToolId === opt.id;
              let cls = 'bg-sky-50 hover:bg-sky-100 border-sky-200 text-slate-800';
              if (pickedToolId !== null) {
                if (isCorrect) cls = 'bg-emerald-500 border-emerald-600 text-white';
                else if (isPicked) cls = 'bg-rose-400 border-rose-500 text-white';
                else cls = 'bg-slate-100 border-slate-200 text-slate-400';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handlePickTool(opt.id)}
                  className={`rounded-2xl border-2 p-3 flex items-center gap-3 text-left transition cursor-pointer ${cls}`}
                >
                  <ToolSvg id={opt.id} className="w-16 h-16 shrink-0" />
                  <div>
                    <div className="font-extrabold text-sm sm:text-base">{opt.toolName[lang]}</div>
                    <div className="text-xs opacity-85 font-bold">{opt.workplace[lang]}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {pickedToolId !== null && (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm font-bold text-slate-800">
                💡 {activeHelper.fact[lang]}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setPickedToolId(null);
                    setRoundIdx((i) => (i + 1) % COMMUNITY_HELPERS.length);
                  }}
                  className="clay-btn bg-rose-500 text-white px-4 py-2 text-xs font-extrabold cursor-pointer"
                >
                  {lang === 'en' ? 'Next Helper →' : 'അടുത്ത സഹായി →'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setPickedToolId(null);
                    setRoundIdx(0);
                    setScore(0);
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
