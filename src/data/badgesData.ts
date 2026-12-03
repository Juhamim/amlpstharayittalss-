import { BadgeDef, ExplorerProgress } from '../types';

export const BADGES: BadgeDef[] = [
  {
    id: 'little-explorer',
    title: { en: 'Little Explorer', ml: 'കുഞ്ഞു സഞ്ചാരി' },
    description: {
      en: 'Started your SS Fest Social Science adventure and earned your first 5 stars!',
      ml: 'എസ്.എസ്. ഫെസ്റ്റ് യാത്ര തുടങ്ങി ആദ്യത്തെ 5 നക്ഷത്രങ്ങൾ നേടി!',
    },
    requirementText: {
      en: 'Earn 5 stars anywhere in the app',
      ml: 'ഏതെങ്കിലും വിഭാഗത്തിൽ 5 നക്ഷത്രങ്ങൾ നേടുക',
    },
    iconKey: 'little-explorer',
    color: 'from-amber-400 to-yellow-500',
  },
  {
    id: 'map-master',
    title: { en: 'Map Master', ml: 'ഭൂപട വിദഗ്ധൻ' },
    description: {
      en: 'Mastered directions, Kerala districts, or Map Puzzles!',
      ml: 'ദിശകളും ഭൂപട പസിലുകളും ജില്ലാ കണ്ടെത്തലും വിജയിച്ചു!',
    },
    requirementText: {
      en: 'Complete Map Adventure or win Map Puzzle / District Finder',
      ml: 'ഭൂപട സാഹസികത അല്ലെങ്കിൽ മാപ്പ് പസിൽ / ജില്ലാ കണ്ടെത്തൽ പൂർത്തിയാക്കുക',
    },
    iconKey: 'map-master',
    color: 'from-sky-400 to-blue-600',
  },
  {
    id: 'heritage-hero',
    title: { en: 'Heritage Hero', ml: 'പൈതൃക നായകൻ' },
    description: {
      en: 'Travelled back in time and discovered ancient museums & monuments!',
      ml: 'ചരിത്ര യാത്രയും പഴയകാല മ്യൂസിയം വസ്തുക്കളും വിജയകരമായി പൂർത്തിയാക്കി!',
    },
    requirementText: {
      en: 'Complete Time Traveller, Mystery Museum, or Monument Detective',
      ml: 'ടൈം ട്രാവലർ, മ്യൂസിയം അല്ലെങ്കിൽ സ്മാരക ഗെയിം പൂർത്തിയാക്കുക',
    },
    iconKey: 'heritage-hero',
    color: 'from-amber-500 to-orange-600',
  },
  {
    id: 'kerala-champion',
    title: { en: 'Kerala Champion', ml: 'കേരള ചാമ്പ്യൻ' },
    description: {
      en: 'Explored the beautiful districts, rivers, and landmarks of God’s Own Country!',
      ml: 'കേരളത്തിലെ മനോഹരമായ ജില്ലകളും നദികളും കാഴ്ചകളും പഠിച്ചു!',
    },
    requirementText: {
      en: 'Explore 5+ Kerala districts and answer 3 district quick quizzes',
      ml: '5-ലധികം കേരള ജില്ലകൾ സന്ദർശിച്ച് 3 ജില്ലാ ചോദ്യങ്ങൾക്ക് ശരിയുത്തരം നൽകുക',
    },
    iconKey: 'kerala-champion',
    color: 'from-emerald-400 to-green-600',
  },
  {
    id: 'india-star',
    title: { en: 'India Star', ml: 'ഇന്ത്യ സ്റ്റാർ' },
    description: {
      en: 'Celebrated India’s National Symbols, states, and wondrous monuments!',
      ml: 'ഇന്ത്യയുടെ ദേശീയ ചിഹ്നങ്ങളും പ്രശസ്ത സ്മാരകങ്ങളും പഠിച്ചു!',
    },
    requirementText: {
      en: 'Explore Incredible India & complete Guess the Monument',
      ml: 'നമ്മുടെ ഇന്ത്യ വിഭാഗത്തിലെ സ്മാരക ക്വിസ് പൂർത്തിയാക്കുക',
    },
    iconKey: 'india-star',
    color: 'from-orange-400 to-rose-500',
  },
  {
    id: 'nature-guardian',
    title: { en: 'Nature Guardian', ml: 'പ്രകൃതി സംരക്ഷകൻ' },
    description: {
      en: 'Protected Earth through waste sorting, eco-choices, and habitat matching!',
      ml: 'ഭൂമിയെ സംരക്ഷിക്കുന്ന ശീലങ്ങളും മൃഗങ്ങളുടെ വാസസ്ഥലവും പഠിച്ചു!',
    },
    requirementText: {
      en: 'Complete any Nature & Environment activity or Habitat / Treasure game',
      ml: 'പ്രകൃതി സംരക്ഷണം, മാലിന്യ തരംതിരിക്കൽ അല്ലെങ്കിൽ ആവാസവ്യവസ്ഥ കളി പൂർത്തിയാക്കുക',
    },
    iconKey: 'nature-guardian',
    color: 'from-lime-400 to-emerald-600',
  },
  {
    id: 'quiz-genius',
    title: { en: 'Quiz Genius', ml: 'ക്വിസ് പ്രതിഭ' },
    description: {
      en: 'Shined brightly in the Social Science Quiz Arena!',
      ml: 'അറിവിന്റെ കളിക്കളത്തിൽ മികച്ച വിജയം നേടി!',
    },
    requirementText: {
      en: 'Finish a Quiz Arena round with at least 60% accuracy',
      ml: 'ക്വിസ് അരീനയിൽ 60%-ലധികം മാർക്കോടെ ഒരു റൗണ്ട് പൂർത്തിയാക്കുക',
    },
    iconKey: 'quiz-genius',
    color: 'from-violet-400 to-purple-600',
  },
  {
    id: 'super-social-scientist',
    title: { en: 'Super Social Scientist', ml: 'സൂപ്പർ സോഷ്യൽ സയന്റിസ്റ്റ്' },
    description: {
      en: 'Ultimate champion of SS Fest Little Champs Fun World!',
      ml: 'എസ്.എസ്. ഫെസ്റ്റ് ലിറ്റിൽ ചാമ്പ്സ് ഫൺ വേൾഡിലെ ഏറ്റവും വലിയ വിജയി!',
    },
    requirementText: {
      en: 'Earn 40+ stars or unlock 5+ explorer badges',
      ml: '40-ലധികം നക്ഷത്രങ്ങളോ 5-ലധികം ബാഡ്ജുകളോ നേടുക',
    },
    iconKey: 'super-social-scientist',
    color: 'from-yellow-400 via-amber-500 to-pink-500',
  },
];

export function evaluateUnlockedBadges(progress: ExplorerProgress): string[] {
  const unlocked = new Set(progress.unlockedBadges);

  if (progress.stars >= 5) {
    unlocked.add('little-explorer');
  }
  if (
    progress.completedActivities.includes('map-adventure-compass') ||
    progress.miniGamesWon.includes('map-puzzle') ||
    progress.miniGamesWon.includes('district-finder')
  ) {
    unlocked.add('map-master');
  }
  if (
    progress.completedActivities.includes('time-traveller') ||
    progress.completedActivities.includes('mystery-museum') ||
    progress.miniGamesWon.includes('monument-detective')
  ) {
    unlocked.add('heritage-hero');
  }
  if (
    progress.visitedDistricts.length >= 5 &&
    progress.completedDistrictQuizzes.length >= 3
  ) {
    unlocked.add('kerala-champion');
  }
  if (
    progress.completedActivities.includes('india-monument-guess') ||
    progress.completedActivities.includes('india-symbols-explored')
  ) {
    unlocked.add('india-star');
  }
  if (
    progress.completedActivities.includes('save-planet') ||
    progress.completedActivities.includes('clean-earth') ||
    progress.miniGamesWon.includes('animal-habitat') ||
    progress.miniGamesWon.includes('nature-treasure')
  ) {
    unlocked.add('nature-guardian');
  }
  if (progress.quizzesCompleted >= 1 && progress.bestQuizAccuracy >= 60) {
    unlocked.add('quiz-genius');
  }
  if (progress.stars >= 40 || unlocked.size >= 5) {
    unlocked.add('super-social-scientist');
  }

  return Array.from(unlocked);
}
