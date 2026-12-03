import React, { useState } from 'react';
import { Award, Edit3, RotateCcw, Star, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BADGES } from '../data/badgesData';
import { BadgeSvg } from '../components/illustrations/WorldCultureSvg';
import { ChinnuMascot } from '../components/ChinnuMascot';
import { soundEngine } from '../utils/audioEngine';
import { APP_TEXT } from '../data/translations';

export const AchievementsView: React.FC = () => {
  const { lang, t, progress, setExplorerName, resetProgress } = useApp();
  const [nameInput, setNameInput] = useState(progress.explorerName);
  const [confirmReset, setConfirmReset] = useState(false);

  const overallPct = Math.min(
    100,
    Math.round(
      (progress.visitedModules.length / 12) * 30 +
        (progress.visitedDistricts.length / 14) * 25 +
        (progress.unlockedBadges.length / 8) * 30 +
        (progress.miniGamesWon.length / 8) * 15
    )
  );

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playCorrect();
    setExplorerName(nameInput);
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="clay-card bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 text-white p-6">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
          <Award className="w-8 h-8" />
          <span>{lang === 'en' ? 'My Achievements – എന്റെ നേട്ടങ്ങൾ' : 'എന്റെ നേട്ടങ്ങൾ – Achievements'}</span>
        </h1>
        <p className={`text-amber-50 font-semibold mt-1 ${lang === 'ml' ? 'font-ml' : ''}`}>
          {lang === 'en'
            ? 'See your Explorer Stars, personal scoreboard, progress bar, and 8 collectible badges!'
            : 'നിന്റെ നക്ഷത്രങ്ങളും സ്കോറും 8 മിന്നും ബാഡ്ജുകളും ഇവിടെ കാണാം!'}
        </p>
      </div>

      <ChinnuMascot
        mood="celebrate"
        message={{
          en: `Way to go, ${progress.explorerName}! You have unlocked ${progress.unlockedBadges.length} out of 8 badges!`,
          ml: `അടിപൊളി ${progress.explorerName}! നീ ഇതുവരെ 8 ബാഡ്ജുകളിൽ ${progress.unlockedBadges.length} എണ്ണം നേടിക്കഴിഞ്ഞു!`,
        }}
      />

      {/* Profile Name & Overall Progress Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 clay-card bg-white p-5 space-y-4">
          <h2 className="font-display text-xl font-extrabold text-slate-800 flex items-center gap-2">
            <Edit3 className="w-5 h-5 text-sky-500" />
            <span>{lang === 'en' ? 'Explorer Pass' : 'സഞ്ചാരി കാർഡ്'}</span>
          </h2>

          <form onSubmit={handleSaveName} className="flex gap-2">
            <input
              type="text"
              value={nameInput}
              maxLength={24}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder={lang === 'en' ? 'Enter your name...' : 'നിന്റെ പേര് എഴുതൂ...'}
              className="flex-1 rounded-2xl border-2 border-sky-200 px-3.5 py-2 text-sm font-extrabold text-slate-800 focus:outline-none focus:border-sky-500"
            />
            <button
              type="submit"
              className="clay-btn bg-sky-500 text-white px-4 py-2 text-xs font-extrabold cursor-pointer"
            >
              {lang === 'en' ? 'Save' : 'സേവ്'}
            </button>
          </form>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-extrabold text-slate-700">
              <span>{lang === 'en' ? 'Fun World Progress' : 'ആകെ പുരോഗതി'}</span>
              <span className="text-emerald-600">{overallPct}%</span>
            </div>
            <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 via-sky-400 to-amber-400 rounded-full transition-all duration-500"
                style={{ width: `${Math.max(5, overallPct)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Stat Tiles */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
          {[
            { label: t(APP_TEXT.starsLabel), value: `${progress.stars} ⭐`, bg: 'bg-amber-50 text-amber-900 border-amber-200' },
            { label: t(APP_TEXT.scoreLabel), value: `${progress.score}`, bg: 'bg-sky-50 text-sky-900 border-sky-200' },
            { label: lang === 'en' ? 'Kerala Districts' : 'കേരള ജില്ലകൾ', value: `${progress.visitedDistricts.length}/14`, bg: 'bg-emerald-50 text-emerald-900 border-emerald-200' },
            { label: lang === 'en' ? 'Mini Games Won' : 'മിനി ഗെയിമുകൾ', value: `${progress.miniGamesWon.length}/8`, bg: 'bg-fuchsia-50 text-fuchsia-900 border-fuchsia-200' },
            { label: lang === 'en' ? 'Quizzes Played' : 'ക്വിസുകൾ', value: `${progress.quizzesCompleted}`, bg: 'bg-indigo-50 text-indigo-900 border-indigo-200' },
            { label: lang === 'en' ? 'Best Quiz Score' : 'മികച്ച ക്വിസ്', value: `${progress.bestQuizAccuracy}%`, bg: 'bg-lime-50 text-lime-900 border-lime-200' },
          ].map((stat, i) => (
            <div key={i} className={`clay-card border-2 ${stat.bg} p-4 text-center flex flex-col justify-center`}>
              <div className="text-xs font-black uppercase opacity-80">{stat.label}</div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold mt-1">{stat.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 8 Collectible Badges */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-extrabold text-slate-800 flex items-center gap-2">
          <Star className="w-6 h-6 text-amber-500 fill-amber-400" />
          <span>{lang === 'en' ? '8 Collectible Explorer Badges' : '8 സഞ്ചാരി ബാഡ്ജുകൾ'}</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BADGES.map((badge) => {
            const unlocked = progress.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`clay-card p-5 text-center space-y-2.5 ${
                  unlocked ? 'bg-white' : 'bg-slate-50/90'
                }`}
              >
                <div className="flex justify-center">
                  <BadgeSvg iconKey={badge.iconKey} unlocked={unlocked} className="w-24 h-24" />
                </div>
                <div className="flex justify-center">
                  {unlocked ? (
                    <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{lang === 'en' ? 'Unlocked!' : 'നേടിക്കഴിഞ്ഞു!'}</span>
                    </span>
                  ) : (
                    <span className="px-3 py-0.5 rounded-full bg-slate-200 text-slate-700 text-xs font-extrabold">
                      🔒 {lang === 'en' ? 'Locked' : 'പൂട്ടിയിരിക്കുന്നു'}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-lg font-extrabold text-slate-800">{badge.title[lang]}</h3>
                <p className={`text-xs font-semibold text-slate-600 ${lang === 'ml' ? 'font-ml' : ''}`}>
                  {unlocked ? badge.description[lang] : badge.requirementText[lang]}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reset Progress Control */}
      <div className="clay-card bg-white p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-bold text-slate-600">
          {lang === 'en'
            ? 'All your stars, districts & badges are saved automatically on this device!'
            : 'നിന്റെ നക്ഷത്രങ്ങളും ബാഡ്ജുകളും ഈ ഉപകരണത്തിൽ തനിയെ സൂക്ഷിക്കപ്പെടുന്നു!'}
        </div>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="clay-btn bg-rose-100 text-rose-800 px-3.5 py-1.5 text-xs font-extrabold flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Reset Progress' : 'റീസെറ്റ് ചെയ്യുക'}</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold text-rose-700">
              {lang === 'en' ? 'Clear all stars?' : 'എല്ലാം മായ്ക്കണോ?'}
            </span>
            <button
              type="button"
              onClick={() => {
                resetProgress();
                setNameInput('Little Champ');
                setConfirmReset(false);
              }}
              className="clay-btn bg-rose-500 text-white px-3 py-1 text-xs font-extrabold cursor-pointer"
            >
              {lang === 'en' ? 'Yes, Reset' : 'അതെ'}
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="clay-btn bg-slate-200 text-slate-800 px-3 py-1 text-xs font-extrabold cursor-pointer"
            >
              {lang === 'en' ? 'Cancel' : 'വേണ്ട'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
