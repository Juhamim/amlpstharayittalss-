import { BilingualText, RouteId } from '../types';

export interface NavCardItem {
  id: RouteId;
  number: number;
  title: BilingualText;
  description: BilingualText;
  colorGradient: string;
  badgeColor: string;
  illustrationKey: string;
}

export const APP_TEXT = {
  brandBanner: {
    en: 'SS FEST – LITTLE CHAMPS FUN WORLD',
    ml: 'എസ്.എസ്. ഫെസ്റ്റ് – കുഞ്ഞു സഞ്ചാരികളുടെ വിജ്ഞാനലോകം',
  },
  mainHeading: {
    en: 'Junior Explorers',
    ml: '🌍 കുഞ്ഞു സഞ്ചാരികൾ',
  },
  subtitle: {
    en: 'Discover the World, Learn Something New!',
    ml: 'ലോകം അറിയാം, പുതിയ കാര്യങ്ങൾ പഠിക്കാം!',
  },
  closingSlogan: {
    en: 'LEARN THE WORLD. EXPLORE THE UNKNOWN. BECOME A SUPER EXPLORER!',
    ml: 'ലോകം അറിയാം, കൗതുകത്തോടെ പഠിക്കാം, മിടുക്കരായി വളരാം!',
  },
  backToPark: {
    en: 'Back to Home',
    ml: 'പ്രധാന വേദിയിലേക്ക്',
  },
  starsLabel: {
    en: 'Stars',
    ml: 'നക്ഷത്രങ്ങൾ',
  },
  scoreLabel: {
    en: 'Score',
    ml: 'സ്കോർ',
  },
  musicOn: {
    en: 'Music On',
    ml: 'സംഗീതം ഓൺ',
  },
  musicOff: {
    en: 'Music Off',
    ml: 'സംഗീതം ഓഫ്',
  },
  sfxOn: {
    en: 'Sounds On',
    ml: 'ശബ്ദം ഓൺ',
  },
  sfxOff: {
    en: 'Muted',
    ml: 'ശബ്ദം ഓഫ്',
  },
  voiceRead: {
    en: 'Listen',
    ml: 'കേൾക്കാം',
  },
  chinnuName: {
    en: 'Chinnu Explorer Guide',
    ml: 'ചിന്നു – വഴികാട്ടി',
  },
  chinnuWelcome: {
    en: "Hi! I'm Chinnu! Tap any card below to explore Kerala, India, history, nature, and fun games!",
    ml: 'നമസ്കാരം കൂട്ടുകാരേ! ഞാൻ ചിന്നു! കേരളം, ഇന്ത്യ, ചരിത്രം, പ്രകൃതി, രസകരമായ കളികൾ എന്നിവ കാണാൻ താഴെയുള്ള കാർഡുകളിൽ തൊടൂ!',
  },
  correctFeedback: {
    en: 'Excellent! You are a Super Explorer!',
    ml: 'അടിപൊളി! നീ മിടുക്കനാണ്! 🌟',
  },
  incorrectFeedback: {
    en: "Good try! Let's learn something new!",
    ml: 'സാരമില്ല! നമുക്ക് വീണ്ടും ശ്രമിക്കാം!',
  },
  restartBtn: {
    en: 'Play Again',
    ml: 'വീണ്ടും കളിക്കാം',
  },
  hintBtn: {
    en: 'Show Hint',
    ml: 'സൂചന കാണാം',
  },
  exploreNow: {
    en: 'Explore',
    ml: 'തുടങ്ങാം',
  },
  completedBadge: {
    en: 'Explored ✓',
    ml: 'കണ്ടുകഴിഞ്ഞു ✓',
  },
};

export const NAV_CARDS: NavCardItem[] = [
  {
    id: 'map-adventure',
    number: 1,
    title: { en: 'Map Adventure', ml: 'ഭൂപട സാഹസികത' },
    description: {
      en: 'Zoom from World to Kerala, learn compass directions & map symbols.',
      ml: 'ലോകത്തിൽ നിന്ന് കേരളത്തിലേക്ക് യാത്ര ചെയ്യാം, ദിശകളും ഭൂപട ചിഹ്നങ്ങളും പഠിക്കാം.',
    },
    colorGradient: 'from-sky-600 to-blue-700',
    badgeColor: 'bg-sky-100 text-sky-900',
    illustrationKey: 'nav-map',
  },
  {
    id: 'incredible-india',
    number: 2,
    title: { en: 'Incredible India', ml: 'നമ്മുടെ ഇന്ത്യ' },
    description: {
      en: 'Explore India’s map, national symbols & famous monuments.',
      ml: 'ഇന്ത്യയുടെ ഭൂപടം, ദേശീയ ചിഹ്നങ്ങൾ, പ്രശസ്ത സ്മാരകങ്ങൾ എന്നിവ കാണാം.',
    },
    colorGradient: 'from-amber-600 to-orange-700',
    badgeColor: 'bg-amber-100 text-amber-900',
    illustrationKey: 'taj-mahal',
  },
  {
    id: 'kerala-explorer',
    number: 3,
    title: { en: 'Kerala Explorer', ml: 'കേരളത്തെ അറിയാം' },
    description: {
      en: 'Explore all 14 districts, rivers, Western Ghats & famous landmarks.',
      ml: '14 ജില്ലകളും പുഴകളും പശ്ചിമഘട്ടവും മനോഹര കാഴ്ചകളും കണ്ടെത്താം.',
    },
    colorGradient: 'from-emerald-600 to-green-700',
    badgeColor: 'bg-emerald-100 text-emerald-900',
    illustrationKey: 'alappuzha-houseboat',
  },
  {
    id: 'history-heritage',
    number: 4,
    title: { en: 'History and Heritage', ml: 'ചരിത്രവും പൈതൃകവും' },
    description: {
      en: 'Travel through history & identify real museum artifacts.',
      ml: 'ചരിത്ര കാലഘട്ടങ്ങളിലൂടെ സഞ്ചരിക്കാം, പഴയകാല മ്യൂസിയം വസ്തുക്കൾ തിരിച്ചറിയാം.',
    },
    colorGradient: 'from-yellow-700 to-amber-800',
    badgeColor: 'bg-yellow-100 text-amber-900',
    illustrationKey: 'museum',
  },
  {
    id: 'community-helpers',
    number: 5,
    title: { en: 'Community Helpers', ml: 'നമ്മുടെ സഹായികൾ' },
    description: {
      en: 'Meet 12 caring helpers & match their real tools and workplaces.',
      ml: '12 സഹായികളെ പരിചയപ്പെടാം, അവരുടെ ഉപകരണങ്ങളും ജോലിസ്ഥലങ്ങളും കണ്ടെത്താം.',
    },
    colorGradient: 'from-rose-600 to-pink-700',
    badgeColor: 'bg-rose-100 text-rose-900',
    illustrationKey: 'helper-doctor',
  },
  {
    id: 'nature-environment',
    number: 6,
    title: { en: 'Nature and Environment', ml: 'പ്രകൃതിയും പരിസ്ഥിതിയും' },
    description: {
      en: 'Protect Earth, match animal habitats & sort waste cleanly.',
      ml: 'ഭൂമിയെ സംരക്ഷിക്കാം, മൃഗങ്ങളുടെ വാസസ്ഥലവും ശുചിത്വവും പഠിക്കാം.',
    },
    colorGradient: 'from-green-600 to-teal-700',
    badgeColor: 'bg-lime-100 text-lime-900',
    illustrationKey: 'forest-mountain',
  },
  {
    id: 'transport-communication',
    number: 7,
    title: { en: 'Transport & Communication', ml: 'ഗതാഗതവും വാർത്താവിനിമയവും' },
    description: {
      en: 'Explore trains, ships & planes plus how messages travel.',
      ml: 'വാഹനങ്ങളുടെ ലോകവും കത്ത് മുതൽ ഇന്റർനെറ്റ് വരെയുള്ള യാത്രയും.',
    },
    colorGradient: 'from-cyan-600 to-teal-700',
    badgeColor: 'bg-cyan-100 text-cyan-900',
    illustrationKey: 'vehicle-train',
  },
  {
    id: 'festivals-culture',
    number: 8,
    title: { en: 'Festivals and Culture', ml: 'ഉത്സവങ്ങളും സംസ്കാരവും' },
    description: {
      en: 'Celebrate 8 joyful festivals, traditional foods, dances & drums.',
      ml: '8 ഉത്സവങ്ങളും പരമ്പരാഗത ഭക്ഷണവും കലാരൂപങ്ങളും വാദ്യങ്ങളും അറിയാം.',
    },
    colorGradient: 'from-purple-600 to-fuchsia-700',
    badgeColor: 'bg-purple-100 text-purple-900',
    illustrationKey: 'fest-onam',
  },
  {
    id: 'quiz-arena',
    number: 9,
    title: { en: 'Social Science Quiz Arena', ml: 'അറിവിന്റെ കളിക്കളം' },
    description: {
      en: 'Choose your category & level in the quiz championship.',
      ml: 'ഇഷ്ടമുള്ള വിഷയവും ലെവലും തിരഞ്ഞെടുത്ത് ക്വിസ് ചാമ്പ്യനാകൂ.',
    },
    colorGradient: 'from-indigo-600 to-violet-700',
    badgeColor: 'bg-indigo-100 text-indigo-900',
    illustrationKey: 'nav-quiz',
  },
  {
    id: 'mini-games',
    number: 10,
    title: { en: 'Mini Games', ml: 'മിനി ഗെയിമുകൾ' },
    description: {
      en: 'Play 8 interactive map, monument & nature discovery games.',
      ml: '8 രസകരമായ ഭൂപട, സ്മാരക, പ്രകൃതി കണ്ടെത്തൽ കളികൾ കളിക്കാം.',
    },
    colorGradient: 'from-fuchsia-600 to-rose-700',
    badgeColor: 'bg-fuchsia-100 text-fuchsia-900',
    illustrationKey: 'nav-games',
  },
  {
    id: 'achievements',
    number: 11,
    title: { en: 'My Achievements', ml: 'എന്റെ നേട്ടങ്ങൾ' },
    description: {
      en: 'Check your stars, progress bar & 8 explorer medals.',
      ml: 'നിന്റെ നക്ഷത്രങ്ങളും പുരോഗതിയും 8 സഞ്ചാരി മെഡലുകളും കാണാം.',
    },
    colorGradient: 'from-amber-500 to-yellow-600',
    badgeColor: 'bg-yellow-100 text-yellow-900',
    illustrationKey: 'nav-trophy',
  },
  {
    id: 'photo-booth',
    number: 12,
    title: { en: 'SS Fest Photo Booth', ml: 'എസ്.എസ്. ഫെസ്റ്റ് ഫോട്ടോ ബൂത്ത്' },
    description: {
      en: 'Snap a souvenir photo with themed frames & scannable QR code.',
      ml: 'മനോഹരമായ ഫ്രെയിമുകളിൽ ഫോട്ടോ എടുക്കൂ, ക്യു.ആർ കോഡും ഡൗൺലോഡും.',
    },
    colorGradient: 'from-pink-600 to-purple-700',
    badgeColor: 'bg-pink-100 text-pink-900',
    illustrationKey: 'nav-camera',
  },
];

export const getBilingual = (text: BilingualText, lang: 'en' | 'ml') => text[lang];
