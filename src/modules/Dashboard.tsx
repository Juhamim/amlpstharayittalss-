import React from 'react';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { APP_TEXT, NAV_CARDS } from '../data/translations';
import { HeroBannerSvg } from '../components/illustrations/HeroBannerSvg';
import { NavCardSvg } from '../components/illustrations/NavCardSvg';
import { ChinnuMascot } from '../components/ChinnuMascot';

export const Dashboard: React.FC = () => {
  const { lang, t, navigate, progress } = useApp();

  const totalProgressPct = Math.min(
    100,
    Math.round(
      ((progress.visitedModules.length / 12) * 35 +
        (progress.visitedDistricts.length / 14) * 25 +
        (progress.unlockedBadges.length / 8) * 40)
    )
  );

  return (
    <div className="space-y-6 pb-10">
      {/* Panoramic Theme-Park Hero Card */}
      <section className="clay-card relative overflow-hidden bg-sky-200 min-h-[240px] sm:min-h-[290px] flex items-end">
        <HeroBannerSvg className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />

        <div className="relative z-10 w-full p-5 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-4 text-white">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-300 text-amber-950 font-black text-xs shadow">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t(APP_TEXT.brandBanner)}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold drop-shadow-md leading-tight">
              {t(APP_TEXT.mainHeading)}
            </h1>
            <p className={`text-sky-50 font-bold text-base sm:text-lg drop-shadow ${lang === 'ml' ? 'font-ml' : ''}`}>
              {t(APP_TEXT.subtitle)}
            </p>
          </div>

          {/* Explorer Progress Summary Pill */}
          <div className="clay-card bg-white/92 text-slate-800 px-4 py-3 min-w-[210px]">
            <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
              <span>{lang === 'en' ? `Hi, ${progress.explorerName}!` : `ഹായ്, ${progress.explorerName}!`}</span>
              <span className="text-emerald-700">{totalProgressPct}%</span>
            </div>
            <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 via-sky-400 to-amber-400 rounded-full transition-all duration-500"
                style={{ width: `${Math.max(8, totalProgressPct)}%` }}
              />
            </div>
            <div className="mt-1.5 text-[11px] font-bold text-slate-600 flex justify-between">
              <span>⭐ {progress.stars} {t(APP_TEXT.starsLabel)}</span>
              <span>🏆 {progress.unlockedBadges.length}/8</span>
            </div>
          </div>
        </div>
      </section>

      {/* Chinnu Welcome Companion */}
      <ChinnuMascot
        mood="wave"
        message={APP_TEXT.chinnuWelcome}
      />

      {/* 12 Theme-Park Navigation Cards */}
      <section aria-label={lang === 'en' ? 'Learning Zones' : 'പഠന വിഭാഗങ്ങൾ'}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {NAV_CARDS.map((card, idx) => {
            const isVisited = progress.visitedModules.includes(card.id);
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => navigate(card.id)}
                style={{ animationDelay: `${idx * 40}ms` }}
                className="clay-card bg-white text-left p-4 sm:p-5 flex flex-col justify-between gap-3 group cursor-pointer animate-pop-in"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="transform group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
                      <NavCardSvg iconKey={card.illustrationKey} className="w-16 h-16" />
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-black ${card.badgeColor}`}>
                        #{card.number}
                      </span>
                      {isVisited && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3" />
                          {t(APP_TEXT.completedBadge)}
                        </span>
                      )}
                    </div>
                  </div>

                  <h2 className={`font-display text-lg sm:text-xl font-extrabold text-slate-800 mb-1 ${lang === 'ml' ? 'font-ml' : ''}`}>
                    {card.title[lang]}
                  </h2>
                  <p className={`text-xs sm:text-sm text-slate-600 font-semibold leading-snug ${lang === 'ml' ? 'font-ml' : ''}`}>
                    {card.description[lang]}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r ${card.colorGradient} text-white font-extrabold text-xs shadow`}
                  >
                    <span>{t(APP_TEXT.exploreNow)}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Closing Slogan Footer Banner */}
      <footer className="clay-card bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white p-5 sm:p-6 text-center space-y-1.5">
        <p className="font-display text-base sm:text-xl font-extrabold tracking-wide">
          🌟 {APP_TEXT.closingSlogan.en}
        </p>
        <p className="font-ml text-sm sm:text-base font-bold text-yellow-200">
          {APP_TEXT.closingSlogan.ml}
        </p>
      </footer>
    </div>
  );
};
