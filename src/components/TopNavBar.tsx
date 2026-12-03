import React from 'react';
import { Home, Music, Volume2, VolumeX, Star, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { APP_TEXT } from '../data/translations';

export const TopNavBar: React.FC = () => {
  const {
    lang,
    setLang,
    t,
    route,
    navigate,
    progress,
    musicOn,
    toggleMusic,
    sfxMuted,
    toggleSfx,
  } = useApp();

  return (
    <header className="sticky top-0 z-40 px-3 pt-2.5 pb-1">
      <div className="max-w-7xl mx-auto clay-card bg-white/92 backdrop-blur-md px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        {/* Left: Home Button & Brand Title */}
        <div className="flex items-center gap-2.5 min-w-0">
          {route !== 'dashboard' ? (
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="clay-btn bg-gradient-to-r from-sky-400 to-blue-500 text-white px-3.5 py-2 font-extrabold text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">{t(APP_TEXT.backToPark)}</span>
            </button>
          ) : (
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-300 to-orange-400 border-2 border-white shadow flex items-center justify-center text-xl">
              🌍
            </div>
          )}

          <div className="truncate">
            <div className="text-[11px] font-black tracking-wider text-orange-600 uppercase truncate">
              {t(APP_TEXT.brandBanner)}
            </div>
            <div className="font-display font-bold text-sm sm:text-base text-slate-800 truncate">
              {lang === 'en' ? 'Junior Explorers • കുഞ്ഞു സഞ്ചാരികൾ' : 'കുഞ്ഞു സഞ്ചാരികൾ • Junior Explorers'}
            </div>
          </div>
        </div>

        {/* Right: Stars, Achievements shortcut, Language Switch, Audio Toggles */}
        <div className="flex items-center flex-wrap gap-2">
          {/* Star Counter Chip */}
          <button
            type="button"
            onClick={() => navigate('achievements')}
            title={t(APP_TEXT.starsLabel)}
            className="clay-btn bg-gradient-to-r from-yellow-300 to-amber-400 text-amber-950 px-3 py-1.5 font-extrabold text-sm flex items-center gap-1.5 cursor-pointer"
          >
            <Star className="w-4 h-4 fill-amber-700 text-amber-800" />
            <span>{progress.stars}</span>
            <span className="hidden md:inline text-xs opacity-80">({progress.score} pts)</span>
          </button>

          {/* Badges shortcut */}
          <button
            type="button"
            onClick={() => navigate('achievements')}
            className="hidden sm:flex clay-btn bg-purple-100 text-purple-900 px-3 py-1.5 font-bold text-xs items-center gap-1 cursor-pointer"
          >
            <Award className="w-4 h-4 text-purple-600" />
            <span>{progress.unlockedBadges.length}/8</span>
          </button>

          {/* Bilingual Pill Toggle */}
          <div
            className="flex items-center bg-sky-100 p-1 rounded-full border-2 border-sky-300 shadow-inner"
            role="group"
            aria-label="Language toggle"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                lang === 'en'
                  ? 'bg-sky-500 text-white shadow'
                  : 'text-sky-900 hover:bg-sky-200/60'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('ml')}
              className={`px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold font-ml transition cursor-pointer ${
                lang === 'ml'
                  ? 'bg-emerald-500 text-white shadow'
                  : 'text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              മലയാളം
            </button>
          </div>

          {/* Music Toggle */}
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={t(musicOn ? APP_TEXT.musicOn : APP_TEXT.musicOff)}
            className={`clay-btn px-2.5 py-1.5 text-xs font-extrabold flex items-center gap-1 cursor-pointer ${
              musicOn
                ? 'bg-emerald-400 text-emerald-950'
                : 'bg-slate-100 text-slate-700'
            }`}
          >
            <Music className="w-4 h-4" />
            <span className="hidden lg:inline">
              {t(musicOn ? APP_TEXT.musicOn : APP_TEXT.musicOff)}
            </span>
          </button>

          {/* SFX Mute Toggle */}
          <button
            type="button"
            onClick={toggleSfx}
            aria-label={t(sfxMuted ? APP_TEXT.sfxOff : APP_TEXT.sfxOn)}
            className={`clay-btn px-2.5 py-1.5 text-xs font-extrabold flex items-center gap-1 cursor-pointer ${
              !sfxMuted
                ? 'bg-sky-200 text-sky-900'
                : 'bg-rose-100 text-rose-800'
            }`}
          >
            {sfxMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
