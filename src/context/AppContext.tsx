import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import {
  BilingualText,
  ChinnuMood,
  ExplorerProgress,
  Language,
  RouteId,
} from '../types';
import { APP_TEXT } from '../data/translations';
import { BADGES, evaluateUnlockedBadges } from '../data/badgesData';
import { soundEngine } from '../utils/audioEngine';
import {
  DEFAULT_PROGRESS,
  loadLanguage,
  loadProgress,
  saveLanguage,
  saveProgress,
} from '../utils/storage';

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (text: BilingualText) => string;
  route: RouteId;
  navigate: (route: RouteId) => void;
  progress: ExplorerProgress;
  setExplorerName: (name: string) => void;
  awardStars: (stars: number, activityKey?: string, bonusScore?: number) => void;
  visitDistrict: (districtId: string) => void;
  completeDistrictQuiz: (districtId: string) => void;
  winMiniGame: (gameId: string, stars?: number) => void;
  recordQuizFinish: (accuracy: number, starsEarned: number, bonusScore: number) => void;
  recordPhotoTaken: () => void;
  resetProgress: () => void;
  musicOn: boolean;
  toggleMusic: () => void;
  sfxMuted: boolean;
  toggleSfx: () => void;
  chinnuMood: ChinnuMood;
  chinnuBubble: BilingualText;
  setChinnuGuide: (mood: ChinnuMood, bubble: BilingualText) => void;
  triggerConfetti: () => void;
  flyingStarBurstId: number;
  unlockedBadgeToast: string | null;
  dismissBadgeToast: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => loadLanguage());
  const [route, setRoute] = useState<RouteId>('dashboard');
  const [progress, setProgress] = useState<ExplorerProgress>(() => loadProgress());
  const [musicOn, setMusicOn] = useState<boolean>(false);
  const [sfxMuted, setSfxMuted] = useState<boolean>(false);
  const [chinnuMood, setChinnuMood] = useState<ChinnuMood>('wave');
  const [chinnuBubble, setChinnuBubble] = useState<BilingualText>(APP_TEXT.chinnuWelcome);
  const [flyingStarBurstId, setFlyingStarBurstId] = useState<number>(0);
  const [unlockedBadgeToast, setUnlockedBadgeToast] = useState<string | null>(null);

  const t = useCallback((text: BilingualText) => text[lang], [lang]);

  const setLang = useCallback((newLang: Language) => {
    soundEngine.playTap();
    setLangState(newLang);
    saveLanguage(newLang);
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'ml' : 'en');
  }, [lang, setLang]);

  const triggerConfetti = useCallback(() => {
    try {
      confetti({
        particleCount: 75,
        spread: 70,
        origin: { y: 0.65 },
        colors: ['#38bdf8', '#facc15', '#4ade80', '#f97316', '#ec4899', '#a855f7'],
      });
    } catch {
      // ignore confetti canvas issues in headless environments
    }
  }, []);

  const updateProgressWithBadges = useCallback(
    (updater: (prev: ExplorerProgress) => ExplorerProgress) => {
      setProgress((prev) => {
        const next = updater(prev);
        const evaluated = evaluateUnlockedBadges(next);
        const newlyAdded = evaluated.find((b) => !prev.unlockedBadges.includes(b));
        const finalState: ExplorerProgress = {
          ...next,
          unlockedBadges: evaluated,
        };
        saveProgress(finalState);
        if (newlyAdded) {
          setUnlockedBadgeToast(newlyAdded);
          soundEngine.playCelebration();
          triggerConfetti();
        }
        return finalState;
      });
    },
    [triggerConfetti]
  );

  const navigate = useCallback(
    (nextRoute: RouteId) => {
      soundEngine.playTap();
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (nextRoute === 'kerala-explorer') {
        soundEngine.playTheme('kerala');
      } else if (nextRoute === 'quiz-arena') {
        soundEngine.playTheme('quiz');
      } else {
        soundEngine.playTheme('dashboard');
      }

      if (nextRoute !== 'dashboard') {
        updateProgressWithBadges((prev) => {
          if (prev.visitedModules.includes(nextRoute)) return prev;
          return {
            ...prev,
            visitedModules: [...prev.visitedModules, nextRoute],
          };
        });
      }
    },
    [updateProgressWithBadges]
  );

  const setExplorerName = useCallback(
    (name: string) => {
      const clean = name.trim() || 'Little Champ';
      updateProgressWithBadges((prev) => ({ ...prev, explorerName: clean }));
    },
    [updateProgressWithBadges]
  );

  const awardStars = useCallback(
    (stars: number, activityKey?: string, bonusScore = 0) => {
      if (stars > 0) {
        setFlyingStarBurstId((id) => id + 1);
      }
      updateProgressWithBadges((prev) => {
        const alreadyDone = activityKey ? prev.completedActivities.includes(activityKey) : false;
        const addedStars = alreadyDone ? Math.min(1, stars) : stars;
        const addedScore = bonusScore || addedStars * 10;
        return {
          ...prev,
          stars: prev.stars + addedStars,
          score: prev.score + addedScore,
          completedActivities:
            activityKey && !alreadyDone
              ? [...prev.completedActivities, activityKey]
              : prev.completedActivities,
        };
      });
    },
    [updateProgressWithBadges]
  );

  const visitDistrict = useCallback(
    (districtId: string) => {
      updateProgressWithBadges((prev) => {
        if (prev.visitedDistricts.includes(districtId)) return prev;
        setFlyingStarBurstId((id) => id + 1);
        return {
          ...prev,
          stars: prev.stars + 1,
          score: prev.score + 10,
          visitedDistricts: [...prev.visitedDistricts, districtId],
        };
      });
    },
    [updateProgressWithBadges]
  );

  const completeDistrictQuiz = useCallback(
    (districtId: string) => {
      updateProgressWithBadges((prev) => {
        const firstTime = !prev.completedDistrictQuizzes.includes(districtId);
        setFlyingStarBurstId((id) => id + 1);
        return {
          ...prev,
          stars: prev.stars + (firstTime ? 2 : 1),
          score: prev.score + (firstTime ? 25 : 10),
          completedDistrictQuizzes: firstTime
            ? [...prev.completedDistrictQuizzes, districtId]
            : prev.completedDistrictQuizzes,
        };
      });
    },
    [updateProgressWithBadges]
  );

  const winMiniGame = useCallback(
    (gameId: string, stars = 3) => {
      setFlyingStarBurstId((id) => id + 1);
      soundEngine.playCelebration();
      triggerConfetti();
      updateProgressWithBadges((prev) => {
        const alreadyWon = prev.miniGamesWon.includes(gameId);
        return {
          ...prev,
          stars: prev.stars + stars,
          score: prev.score + stars * 15,
          miniGamesWon: alreadyWon ? prev.miniGamesWon : [...prev.miniGamesWon, gameId],
        };
      });
    },
    [triggerConfetti, updateProgressWithBadges]
  );

  const recordQuizFinish = useCallback(
    (accuracy: number, starsEarned: number, bonusScore: number) => {
      setFlyingStarBurstId((id) => id + 1);
      soundEngine.playCelebration();
      triggerConfetti();
      updateProgressWithBadges((prev) => ({
        ...prev,
        stars: prev.stars + starsEarned,
        score: prev.score + bonusScore,
        quizzesCompleted: prev.quizzesCompleted + 1,
        bestQuizAccuracy: Math.max(prev.bestQuizAccuracy, accuracy),
      }));
    },
    [triggerConfetti, updateProgressWithBadges]
  );

  const recordPhotoTaken = useCallback(() => {
    setFlyingStarBurstId((id) => id + 1);
    updateProgressWithBadges((prev) => ({
      ...prev,
      stars: prev.stars + 2,
      score: prev.score + 20,
      photosTaken: prev.photosTaken + 1,
    }));
  }, [updateProgressWithBadges]);

  const resetProgress = useCallback(() => {
    saveProgress(DEFAULT_PROGRESS);
    setProgress(DEFAULT_PROGRESS);
    setUnlockedBadgeToast(null);
  }, []);

  const toggleMusic = useCallback(() => {
    const next = !musicOn;
    setMusicOn(next);
    const theme = route === 'kerala-explorer' ? 'kerala' : route === 'quiz-arena' ? 'quiz' : 'dashboard';
    soundEngine.setMusicEnabled(next, theme);
  }, [musicOn, route]);

  const toggleSfx = useCallback(() => {
    const next = !sfxMuted;
    setSfxMuted(next);
    soundEngine.setSfxMuted(next);
    if (!next) soundEngine.playTap();
  }, [sfxMuted]);

  const setChinnuGuide = useCallback((mood: ChinnuMood, bubble: BilingualText) => {
    setChinnuMood(mood);
    setChinnuBubble(bubble);
  }, []);

  useEffect(() => {
    if (!unlockedBadgeToast) return;
    const timer = window.setTimeout(() => setUnlockedBadgeToast(null), 5500);
    return () => window.clearTimeout(timer);
  }, [unlockedBadgeToast]);

  const badgeToastObj = unlockedBadgeToast ? BADGES.find((b) => b.id === unlockedBadgeToast) : null;

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t,
        route,
        navigate,
        progress,
        setExplorerName,
        awardStars,
        visitDistrict,
        completeDistrictQuiz,
        winMiniGame,
        recordQuizFinish,
        recordPhotoTaken,
        resetProgress,
        musicOn,
        toggleMusic,
        sfxMuted,
        toggleSfx,
        chinnuMood,
        chinnuBubble,
        setChinnuGuide,
        triggerConfetti,
        flyingStarBurstId,
        unlockedBadgeToast,
        dismissBadgeToast: () => setUnlockedBadgeToast(null),
      }}
    >
      {children}

      {/* Flying Star Reward Visual */}
      {flyingStarBurstId > 0 && (
        <div
          key={flyingStarBurstId}
          className="pointer-events-none fixed bottom-24 right-8 z-50 flex gap-2"
          aria-hidden="true"
        >
          <span className="animate-fly-star text-4xl drop-shadow-md">⭐</span>
          <span className="animate-fly-star text-3xl drop-shadow-md" style={{ animationDelay: '0.1s' }}>
            🌟
          </span>
        </div>
      )}

      {/* Badge Unlocked Celebration Toast */}
      {badgeToastObj && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md animate-pop-in">
          <div className="clay-card bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-300 p-4 flex items-center gap-4 text-slate-900">
            <div className="text-4xl animate-bounce">🏆</div>
            <div className="flex-1">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
                {lang === 'en' ? 'New Badge Unlocked!' : 'പുതിയ ബാഡ്ജ് ലഭിച്ചു!'}
              </div>
              <div className="text-lg font-extrabold">{badgeToastObj.title[lang]}</div>
              <div className="text-xs font-semibold text-slate-700">{badgeToastObj.description[lang]}</div>
            </div>
            <button
              type="button"
              onClick={() => setUnlockedBadgeToast(null)}
              className="clay-btn bg-white px-3 py-1.5 text-xs font-extrabold text-amber-900"
            >
              {lang === 'ml' ? 'ശരി!' : 'OK!'}
            </button>
          </div>
        </div>
      )}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
