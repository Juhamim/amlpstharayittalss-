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
    ml: 'എസ്.എസ്. ഫെസ്റ്റ് – ലിറ്റിൽ ചാമ്പ്സ് ഫൺ വേൾഡ്',
  },
  mainHeading: {
    en: '🌍 Junior Explorers – കുഞ്ഞു സഞ്ചാരികൾ',
    ml: '🌍 കുഞ്ഞു സഞ്ചാരികൾ – Junior Explorers',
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
    en: 'Back to Fun World',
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
    en: 'Chinnu Explorer',
    ml: 'ചിന്നു സഞ്ചാരി',
  },
  chinnuWelcome: {
    en: "Hi! I'm Chinnu! Tap any adventure card to explore Kerala, India, history, nature, and fun games!",
    ml: 'ഹായ് കൂട്ടുകാരേ! ഞാൻ ചിന്നു! കേരളം, ഇന്ത്യ, ചരിത്രം, പ്രകൃതി, രസകരമായ കളികൾ എന്നിവ കാണാൻ കാർഡുകളിൽ തൊടൂ!',
  },
  correctFeedback: {
    en: 'Excellent! You are a Super Explorer! 🌟',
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
    en: 'Ask Chinnu for a Hint',
    ml: 'ചിന്നുവിനോട് സൂചന ചോദിക്കാം',
  },
  exploreNow: {
    en: 'Explore!',
    ml: 'തുടങ്ങാം!',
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
      en: 'Zoom from World to Kerala, learn compass directions & map symbols!',
      ml: 'ലോകത്തിൽ നിന്ന് കേരളത്തിലേക്ക് യാത്ര ചെയ്യാം, ദിശകളും ചിഹ്നങ്ങളും പഠിക്കാം!',
    },
    colorGradient: 'from-sky-400 to-blue-500',
    badgeColor: 'bg-sky-100 text-sky-800',
    illustrationKey: 'map-adventure',
  },
  {
    id: 'incredible-india',
    number: 2,
    title: { en: 'Incredible India', ml: 'നമ്മുടെ ഇന്ത്യ' },
    description: {
      en: 'Explore India’s map, national symbols & famous monuments!',
      ml: 'ഇന്ത്യയുടെ ഭൂപടം, ദേശീയ ചിഹ്നങ്ങൾ, പ്രശസ്ത സ്മാരകങ്ങൾ എന്നിവ കാണാം!',
    },
    colorGradient: 'from-orange-400 to-amber-500',
    badgeColor: 'bg-orange-100 text-orange-800',
    illustrationKey: 'india',
  },
  {
    id: 'kerala-explorer',
    number: 3,
    title: { en: 'Kerala Explorer', ml: 'കേരളത്തെ അറിയാം' },
    description: {
      en: 'Click all 14 districts, rivers, Western Ghats & lovely landmarks!',
      ml: '14 ജില്ലകളും പുഴകളും പശ്ചിമഘട്ടവും മനോഹര കാഴ്ചകളും കണ്ടെത്താം!',
    },
    colorGradient: 'from-emerald-400 to-green-600',
    badgeColor: 'bg-emerald-100 text-emerald-800',
    illustrationKey: 'kerala',
  },
  {
    id: 'history-heritage',
    number: 4,
    title: { en: 'History and Heritage', ml: 'ചരിത്രവും പൈതൃകവും' },
    description: {
      en: 'Ride the Time Machine & solve the Mystery Museum artifacts!',
      ml: 'ടൈം മെഷീനിൽ സഞ്ചരിക്കാം, മ്യൂസിയത്തിലെ പഴയ വസ്തുക്കൾ തിരിച്ചറിയാം!',
    },
    colorGradient: 'from-amber-400 to-yellow-600',
    badgeColor: 'bg-amber-100 text-amber-900',
    illustrationKey: 'history',
  },
  {
    id: 'community-helpers',
    number: 5,
    title: { en: 'Community Helpers', ml: 'നമ്മുടെ സഹായികൾ' },
    description: {
      en: 'Meet 12 caring helpers & match their special tools!',
      ml: '12 സഹായികളെ പരിചയപ്പെടാം, അവരുടെ ഉപകരണങ്ങൾ കണ്ടെത്താം!',
    },
    colorGradient: 'from-rose-400 to-pink-500',
    badgeColor: 'bg-rose-100 text-rose-800',
    illustrationKey: 'helpers',
  },
  {
    id: 'nature-environment',
    number: 6,
    title: { en: 'Nature and Environment', ml: 'പ്രകൃതിയും പരിസ്ഥിതിയും' },
    description: {
      en: 'Protect Earth, match animal habitats & sort waste cleanly!',
      ml: 'ഭൂമിയെ സംരക്ഷിക്കാം, മൃഗങ്ങളുടെ വാസസ്ഥലവും ശുചിത്വവും പഠിക്കാം!',
    },
    colorGradient: 'from-lime-400 to-emerald-500',
    badgeColor: 'bg-lime-100 text-lime-800',
    illustrationKey: 'nature',
  },
  {
    id: 'transport-communication',
    number: 7,
    title: { en: 'Transport & Communication', ml: 'ഗതാഗതവും വാർത്താവിനിമയവും' },
    description: {
      en: 'See animated trains, planes & boats, plus how messages travel!',
      ml: 'വാഹനങ്ങളുടെ ലോകവും കത്ത് മുതൽ ഇന്റർനെറ്റ് വരെയുള്ള യാത്രയും!',
    },
    colorGradient: 'from-cyan-400 to-teal-500',
    badgeColor: 'bg-cyan-100 text-cyan-800',
    illustrationKey: 'transport',
  },
  {
    id: 'festivals-culture',
    number: 8,
    title: { en: 'Festivals and Culture', ml: 'ഉത്സവങ്ങളും സംസ്കാരവും' },
    description: {
      en: 'Celebrate 8 joyful festivals, traditional foods, dances & drums!',
      ml: '8 ഉത്സവങ്ങളും പരമ്പരാഗത ഭക്ഷണവും കലാരൂപങ്ങളും വാദ്യങ്ങളും അറിയാം!',
    },
    colorGradient: 'from-purple-400 to-fuchsia-500',
    badgeColor: 'bg-purple-100 text-purple-800',
    illustrationKey: 'festivals',
  },
  {
    id: 'quiz-arena',
    number: 9,
    title: { en: 'Social Science Quiz Arena', ml: 'അറിവിന്റെ കളിക്കളം' },
    description: {
      en: 'Choose your category & level in the exciting quiz championship!',
      ml: 'ഇഷ്ടമുള്ള വിഷയവും ലെവലും തിരഞ്ഞെടുത്ത് ക്വിസ് ചാമ്പ്യനാകൂ!',
    },
    colorGradient: 'from-indigo-400 to-violet-600',
    badgeColor: 'bg-indigo-100 text-indigo-800',
    illustrationKey: 'quiz',
  },
  {
    id: 'mini-games',
    number: 10,
    title: { en: 'Mini Games', ml: 'മിനി ഗെയിമുകൾ' },
    description: {
      en: 'Play 8 super fun interactive puzzles, finders & treasure hunts!',
      ml: '8 രസകരമായ പസിലുകളും കണ്ടെത്തൽ ഗെയിമുകളും കളിക്കാം!',
    },
    colorGradient: 'from-fuchsia-400 to-rose-500',
    badgeColor: 'bg-fuchsia-100 text-fuchsia-800',
    illustrationKey: 'games',
  },
  {
    id: 'achievements',
    number: 11,
    title: { en: 'My Achievements', ml: 'എന്റെ നേട്ടങ്ങൾ' },
    description: {
      en: 'Check your stars, progress bar & 8 shiny explorer badges!',
      ml: 'നിന്റെ നക്ഷത്രങ്ങളും പുരോഗതിയും 8 മിന്നും ബാഡ്ജുകളും കാണാം!',
    },
    colorGradient: 'from-yellow-400 to-orange-500',
    badgeColor: 'bg-yellow-100 text-yellow-900',
    illustrationKey: 'achievements',
  },
  {
    id: 'photo-booth',
    number: 12,
    title: { en: 'SS Fest Photo Booth', ml: 'എസ്.എസ്. ഫെസ്റ്റ് ഫോട്ടോ ബൂത്ത്' },
    description: {
      en: 'Snap a souvenir photo with themed frames & scannable QR code!',
      ml: 'രസകരമായ ഫ്രെയിമുകളിൽ ഫോട്ടോ എടുക്കൂ, ക്യു.ആർ കോഡും ഡൗൺലോഡും!',
    },
    colorGradient: 'from-pink-400 to-purple-500',
    badgeColor: 'bg-pink-100 text-pink-800',
    illustrationKey: 'photo-booth',
  },
];

export const getBilingual = (text: BilingualText, lang: 'en' | 'ml') => text[lang];
