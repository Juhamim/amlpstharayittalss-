import { ExplorerProgress, Language } from '../types';
import { evaluateUnlockedBadges } from '../data/badgesData';

const STORAGE_KEY_PROGRESS = 'ss_fest_junior_explorers_progress_v2';
const STORAGE_KEY_LANG = 'ss_fest_junior_explorers_lang_v2';

export const DEFAULT_PROGRESS: ExplorerProgress = {
  explorerName: 'കുഞ്ഞു സഞ്ചാരി',
  stars: 0,
  score: 0,
  visitedModules: [],
  visitedDistricts: [],
  completedDistrictQuizzes: [],
  completedActivities: [],
  quizzesCompleted: 0,
  bestQuizAccuracy: 0,
  miniGamesWon: [],
  unlockedBadges: [],
  photosTaken: 0,
};

export function loadLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_LANG);
    return saved === 'en' ? 'en' : 'ml';
  } catch {
    return 'ml';
  }
}

export function saveLanguage(lang: Language) {
  try {
    localStorage.setItem(STORAGE_KEY_LANG, lang);
  } catch {
    // ignore storage errors
  }
}

export function loadProgress(): ExplorerProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PROGRESS);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ExplorerProgress>;
    const merged: ExplorerProgress = {
      ...DEFAULT_PROGRESS,
      ...parsed,
      visitedModules: Array.isArray(parsed.visitedModules) ? parsed.visitedModules : [],
      visitedDistricts: Array.isArray(parsed.visitedDistricts) ? parsed.visitedDistricts : [],
      completedDistrictQuizzes: Array.isArray(parsed.completedDistrictQuizzes) ? parsed.completedDistrictQuizzes : [],
      completedActivities: Array.isArray(parsed.completedActivities) ? parsed.completedActivities : [],
      miniGamesWon: Array.isArray(parsed.miniGamesWon) ? parsed.miniGamesWon : [],
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
    };
    merged.unlockedBadges = evaluateUnlockedBadges(merged);
    return merged;
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: ExplorerProgress) {
  try {
    localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(progress));
  } catch {
    // ignore storage errors
  }
}
