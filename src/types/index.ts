export type Language = 'en' | 'ml';

export interface BilingualText {
  en: string;
  ml: string;
}

export type RouteId =
  | 'dashboard'
  | 'map-adventure'
  | 'incredible-india'
  | 'kerala-explorer'
  | 'history-heritage'
  | 'community-helpers'
  | 'nature-environment'
  | 'transport-communication'
  | 'festivals-culture'
  | 'quiz-arena'
  | 'mini-games'
  | 'achievements'
  | 'photo-booth';

export type ChinnuMood = 'wave' | 'celebrate' | 'think' | 'encourage' | 'boat';

export type QuizCategoryId =
  | 'kerala'
  | 'india'
  | 'history'
  | 'environment'
  | 'helpers'
  | 'transport'
  | 'festivals'
  | 'general';

export type QuizDifficulty = 1 | 2 | 3;

export interface QuizQuestion {
  id: string;
  category: QuizCategoryId;
  difficulty: QuizDifficulty;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
  visualType?:
    | 'kerala-landmark'
    | 'india-monument'
    | 'india-symbol'
    | 'helper'
    | 'festival'
    | 'history-artifact'
    | 'vehicle'
    | 'animal';
  visualId?: string;
}

export interface KeralaDistrict {
  id: string;
  order: number;
  name: BilingualText;
  capitalTown: BilingualText;
  region: 'north' | 'central' | 'south';
  coastal: boolean;
  illustrationId: string;
  landmarkName: BilingualText;
  facts: BilingualText[];
  quickQuestion: {
    question: BilingualText;
    options: BilingualText[];
    correctIndex: number;
    explanation: BilingualText;
  };
  svgPath: string;
  labelX: number;
  labelY: number;
  color: string;
}

export interface BadgeDef {
  id: string;
  title: BilingualText;
  description: BilingualText;
  requirementText: BilingualText;
  iconKey: string;
  color: string;
}

export interface ExplorerProgress {
  explorerName: string;
  stars: number;
  score: number;
  visitedModules: string[];
  visitedDistricts: string[];
  completedDistrictQuizzes: string[];
  completedActivities: string[];
  quizzesCompleted: number;
  bestQuizAccuracy: number;
  miniGamesWon: string[];
  unlockedBadges: string[];
  photosTaken: number;
}
