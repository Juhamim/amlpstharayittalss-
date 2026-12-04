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
      <div className="max-w-7xl mx-auto clay-card bg-white/95 backdrop-blur-md px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          {route !== 'dashboard' ? (
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="clay-btn bg-sky-600 text-white px-3.5 py-2 font-extrabold text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">{t(APP_TEXT.backToPark)}</span>
            </button>
          ) : (
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-slate-200 shadow-sm shrink-0">
              <img src="./images/nav-map.jpg" alt="" className="w-full h-full object-cover" />
            </div>
          )}

          <div className="truncate">
            <div className="text-[11px] font-extrabold tracking-wide text-amber-700 truncate">
              {t(APP_TEXT.brandBanner)}
            </div>
            <div className="font-display font-extrabold text-sm sm:text-base text-slate-800 truncate">
              {t(APP_TEXT.mainHeading)}
            </div>
          </div>
        </div>

        <div className="flex items-center flex-wrap gap-2">
          <button
            type="button"
            onClick={() => navigate('achievements')}
            title={t(APP_TEXT.starsLabel)}
            className="clay-btn bg-amber-100 border border-amber-300 text-amber-950 px-3 py-1.5 font-extrabold text-sm flex items-center gap-1.5 cursor-pointer"
          >
            <Star className="w-4 h-4 fill-amber-500 text-amber-600" />
            <span>{progress.stars}</span>
            <span className="hidden md:inline text-xs text-amber-800">
              ({progress.score} {lang === 'ml' ? 'പോയിന്റ്' : 'pts'})
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('achievements')}
            className="hidden sm:flex clay-btn bg-slate-100 text-slate-800 px-3 py-1.5 font-bold text-xs items-center gap-1 cursor-pointer"
          >
            <Award className="w-4 h-4 text-amber-600" />
            <span>{progress.unlockedBadges.length}/8</span>
          </button>

          {/* Language Switcher (Malayalam default) */}
          <div
            className="flex items-center bg-slate-100 p-0.5 rounded-full border border-slate-300"
            role="group"
            aria-label="ഭാഷ തിരഞ്ഞെടുക്കുക"
          >
            <button
              type="button"
              onClick={() => setLang('ml')}
              className={`px-3 py-1 rounded-full text-xs font-extrabold font-ml transition cursor-pointer ${
                lang === 'ml'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-200'
              }`}
            >
              മലയാളം
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-full text-xs font-extrabold transition cursor-pointer ${
                lang === 'en'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={toggleMusic}
            aria-label={t(musicOn ? APP_TEXT.musicOn : APP_TEXT.musicOff)}
            className={`clay-btn px-2.5 py-1.5 text-xs font-extrabold flex items-center gap-1 cursor-pointer ${
              musicOn
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-100 text-slate-700'
            }`}
          >
            <Music className="w-4 h-4" />
            <span className="hidden lg:inline">
              {t(musicOn ? APP_TEXT.musicOn : APP_TEXT.musicOff)}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleSfx}
            aria-label={t(sfxMuted ? APP_TEXT.sfxOff : APP_TEXT.sfxOn)}
            className={`clay-btn px-2.5 py-1.5 text-xs font-extrabold flex items-center gap-1 cursor-pointer ${
              !sfxMuted
                ? 'bg-sky-100 text-sky-900'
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
