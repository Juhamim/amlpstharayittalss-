import { BilingualText } from '../types';

export interface ZoomStep {
  id: string;
  level: BilingualText;
  name: BilingualText;
  fact: BilingualText;
  ringColor: string;
  scaleLabel: string;
}

export const WORLD_ZOOM_STEPS: ZoomStep[] = [
  {
    id: 'earth',
    level: { en: '1. Our Planet', ml: '1. നമ്മുടെ ഭൂമി' },
    name: { en: 'Planet Earth', ml: 'ഭൂമി' },
    fact: {
      en: 'Earth is our home planet! Seen from space, it looks bright blue because of its vast oceans.',
      ml: 'നമ്മൾ ജീവിക്കുന്ന ഗ്രഹമാണ് ഭൂമി. സമുദ്രങ്ങൾ കാരണം ബഹിരാകാശത്തുനിന്ന് ഭൂമി നീലനിറത്തിൽ കാണപ്പെടുന്നു.',
    },
    ringColor: 'from-blue-400 to-emerald-500',
    scaleLabel: '🌍',
  },
  {
    id: 'asia',
    level: { en: '2. Our Continent', ml: '2. നമ്മുടെ ഭൂഖണ്ഡം' },
    name: { en: 'Asia', ml: 'ഏഷ്യ' },
    fact: {
      en: 'Asia is the largest continent in the world! India lies in the southern part of Asia.',
      ml: 'ലോകത്തിലെ ഏറ്റവും വലിയ ഭൂഖണ്ഡമാണ് ഏഷ്യ. ഏഷ്യയുടെ തെക്ക് ഭാഗത്താണ് ഇന്ത്യ സ്ഥിതി ചെയ്യുന്നത്.',
    },
    ringColor: 'from-teal-400 to-cyan-600',
    scaleLabel: '🗺️',
  },
  {
    id: 'india',
    level: { en: '3. Our Country', ml: '3. നമ്മുടെ രാജ്യം' },
    name: { en: 'India', ml: 'ഇന്ത്യ' },
    fact: {
      en: 'India has 28 states and 8 union territories, with New Delhi as its capital city!',
      ml: '28 സംസ്ഥാനങ്ങളും 8 കേന്ദ്രഭരണ പ്രദേശങ്ങളുമുള്ള നമ്മുടെ രാജ്യമാണ് ഇന്ത്യ. തലസ്ഥാനം ന്യൂഡൽഹി!',
    },
    ringColor: 'from-orange-400 to-green-500',
    scaleLabel: '🇮🇳',
  },
  {
    id: 'kerala',
    level: { en: '4. Our State', ml: '4. നമ്മുടെ സംസ്ഥാനം' },
    name: { en: 'Kerala', ml: 'കേരളം' },
    fact: {
      en: 'Kerala sits in southwestern India between the green Western Ghats and the blue Arabian Sea!',
      ml: 'ഇന്ത്യയുടെ തെക്കുപടിഞ്ഞാറേ അറ്റത്ത് പശ്ചിമഘട്ടത്തിനും അറബിക്കടലിനും ഇടയിലാണ് കേരളം!',
    },
    ringColor: 'from-emerald-400 to-green-600',
    scaleLabel: '🌴',
  },
  {
    id: 'my-district',
    level: { en: '5. Our Neighborhood', ml: '5. നമ്മുടെ ജില്ല' },
    name: { en: '14 Lovely Districts', ml: '14 മനോഹര ജില്ലകൾ' },
    fact: {
      en: 'From Kasaragod in the North to Thiruvananthapuram in the South, 14 districts make Kerala special!',
      ml: 'വടക്ക് കാസർഗോഡ് മുതൽ തെക്ക് തിരുവനന്തപുരം വരെ 14 ജില്ലകളാണ് കേരളത്തിലുള്ളത്.',
    },
    ringColor: 'from-pink-400 to-purple-500',
    scaleLabel: '🏡',
  },
];

export interface CompassQuestion {
  id: string;
  direction: 'N' | 'S' | 'E' | 'W';
  prompt: BilingualText;
  explanation: BilingualText;
}

export const COMPASS_CHALLENGES: CompassQuestion[] = [
  {
    id: 'comp-n',
    direction: 'N',
    prompt: {
      en: 'In India, where are the snow-covered Himalayas located on the map?',
      ml: 'ഇന്ത്യയുടെ ഭൂപടത്തിൽ ഹിമാലയ പർവതനിരകൾ ഏത് ദിശയിലാണ്?',
    },
    explanation: {
      en: 'North (Top of the map) is where the mighty Himalayas stand!',
      ml: 'ഭൂപടത്തിന്റെ മുകൾഭാഗമായ വടക്ക് (North) ദിശയിലാണ് ഹിമാലയം.',
    },
  },
  {
    id: 'comp-w',
    direction: 'W',
    prompt: {
      en: 'Which side of Kerala touches the sparkling Arabian Sea?',
      ml: 'കേരളത്തിന്റെ ഏത് വശത്താണ് അറബിക്കടൽ സ്ഥിതി ചെയ്യുന്നത്?',
    },
    explanation: {
      en: 'West (Left on the map)! The Arabian Sea washes Kerala’s western coast.',
      ml: 'പടിഞ്ഞാറ് (West) ഭാഗത്താണ് അറബിക്കടൽ!',
    },
  },
  {
    id: 'comp-e',
    direction: 'E',
    prompt: {
      en: 'On which side of Kerala do the green Western Ghats mountains rise, and where does the Sun appear to rise?',
      ml: 'സൂര്യൻ ഉദിക്കുന്നതും കേരളത്തിന് അതിരിടുന്ന പശ്ചിമഘട്ടം സ്ഥിതി ചെയ്യുന്നതുമായ ദിശ ഏത്?',
    },
    explanation: {
      en: 'East (Right on the map)! The Sun rises in the East.',
      ml: 'കിഴക്ക് (East) ദിശയിലാണ് സൂര്യൻ ഉദിക്കുന്നത്!',
    },
  },
  {
    id: 'comp-s',
    direction: 'S',
    prompt: {
      en: 'Where is Thiruvananthapuram in Kerala and Sri Lanka near India?',
      ml: 'കേരളത്തിൽ തിരുവനന്തപുരവും ഇന്ത്യയ്ക്ക് താഴെ ശ്രീലങ്കയും ഏത് ദിശയിലാണ്?',
    },
    explanation: {
      en: 'South (Bottom of the map)! Thiruvananthapuram is at the southern tip of Kerala.',
      ml: 'ഭൂപടത്തിന്റെ താഴെ ഭാഗമായ തെക്ക് (South) ദിശയിലാണവ.',
    },
  },
];

export const MAP_SYMBOLS = [
  { id: 'capital', symbol: '⭐', name: { en: 'Capital City', ml: 'തലസ്ഥാന നഗരം' }, desc: { en: 'Star marks a state or country capital', ml: 'നക്ഷത്ര ചിഹ്നം തലസ്ഥാനത്തെ കാണിക്കുന്നു' } },
  { id: 'mountain', symbol: '⛰️', name: { en: 'Mountains & Hills', ml: 'മലനിരകൾ' }, desc: { en: 'Triangles show high mountains like Himalayas or Western Ghats', ml: 'ത്രികോണങ്ങൾ മലകളെയും കുന്നുകളെയും കാണിക്കുന്നു' } },
  { id: 'river', symbol: '〰️', name: { en: 'Rivers & Lakes', ml: 'നദികളും തടാകങ്ങളും' }, desc: { en: 'Blue wavy lines trace flowing rivers', ml: 'നീല വരകൾ നദികളെയും ജലാശയങ്ങളെയും കാണിക്കുന്നു' } },
  { id: 'forest', symbol: '🌲', name: { en: 'Forests & Parks', ml: 'കാടുകളും ഉദ്യാനങ്ങളും' }, desc: { en: 'Green trees mark lush forests & sanctuaries', ml: 'പച്ച മരങ്ങൾ വനപ്രദേശങ്ങളെ സൂചിപ്പിക്കുന്നു' } },
  { id: 'fort', symbol: '🏰', name: { en: 'Historical Forts', ml: 'ചരിത്ര കോട്ടകൾ' }, desc: { en: 'Castle symbol marks old heritage forts', ml: 'കോട്ട ചിഹ്നം ചരിത്ര സ്മാരകങ്ങളെ കാണിക്കുന്നു' } },
  { id: 'sea', symbol: '🌊', name: { en: 'Sea & Ocean', ml: 'കടലും സമുദ്രവും' }, desc: { en: 'Blue water surrounds coastal lands', ml: 'നീല നിറം കടലിനെയും സമുദ്രത്തെയും കാണിക്കുന്നു' } },
];

export interface PuzzlePieceDef {
  id: string;
  label: BilingualText;
  hint: BilingualText;
  color: string;
  slotIndex: number;
}

export const KERALA_MAP_PUZZLE_PIECES: PuzzlePieceDef[] = [
  {
    id: 'north-kerala',
    label: { en: 'North Kerala (Malabar)', ml: 'വടക്കൻ കേരളം (മലബാർ)' },
    hint: { en: 'Kasaragod, Kannur, Wayanad, Kozhikode & Malappuram', ml: 'കാസർഗോഡ്, കണ്ണൂർ, വയനാട്, കോഴിക്കോട്, മലപ്പുറം' },
    color: 'from-orange-400 to-rose-400',
    slotIndex: 0,
  },
  {
    id: 'central-kerala',
    label: { en: 'Central Kerala', ml: 'മധ്യ കേരളം' },
    hint: { en: 'Palakkad, Thrissur, Ernakulam & Idukki', ml: 'പാലക്കാട്, തൃശ്ശൂർ, എറണാകുളം, ഇടുക്കി' },
    color: 'from-emerald-400 to-teal-500',
    slotIndex: 1,
  },
  {
    id: 'backwater-kerala',
    label: { en: 'Lakes & Midlands', ml: 'കായൽ മേഖല' },
    hint: { en: 'Kottayam, Alappuzha & Pathanamthitta', ml: 'കോട്ടയം, ആലപ്പുഴ, പത്തനംതിട്ട' },
    color: 'from-cyan-400 to-sky-500',
    slotIndex: 2,
  },
  {
    id: 'south-kerala',
    label: { en: 'South Kerala (Capital)', ml: 'തെക്കൻ കേരളം (തലസ്ഥാനം)' },
    hint: { en: 'Kollam & Thiruvananthapuram', ml: 'കൊല്ലം, തിരുവനന്തപുരം' },
    color: 'from-amber-400 to-yellow-500',
    slotIndex: 3,
  },
];

export const INDIA_MAP_PUZZLE_PIECES: PuzzlePieceDef[] = [
  {
    id: 'india-north',
    label: { en: 'Northern Himalayas & Delhi', ml: 'ഉത്തരേന്ത്യ (ഹിമാലയവും ഡൽഹിയും)' },
    hint: { en: 'Top snowy crown & capital New Delhi', ml: 'വടക്ക് ഭാഗത്തെ ഹിമാലയവും തലസ്ഥാനമായ ന്യൂഡൽഹിയും' },
    color: 'from-sky-400 to-blue-500',
    slotIndex: 0,
  },
  {
    id: 'india-west',
    label: { en: 'Western Desert & Coast', ml: 'പശ്ചിമ ഇന്ത്യ (മരുഭൂമിയും തീരവും)' },
    hint: { en: 'Rajasthan Thar Desert, Gujarat & Mumbai', ml: 'രാജസ്ഥാൻ താർ മരുഭൂമിയും ഗുജറാത്തും മുംബൈയും' },
    color: 'from-amber-400 to-orange-500',
    slotIndex: 1,
  },
  {
    id: 'india-east',
    label: { en: 'Eastern Plains & North-East', ml: 'കിഴക്കൻ ഇന്ത്യ' },
    hint: { en: 'Ganga Plains, Odisha, Bengal & Seven Sisters', ml: 'ഗംഗാ സമതലം, ഒഡീഷ, വടക്കുകിഴക്കൻ സംസ്ഥാനങ്ങൾ' },
    color: 'from-lime-400 to-emerald-500',
    slotIndex: 2,
  },
  {
    id: 'india-south',
    label: { en: 'Southern Peninsula & Kerala', ml: 'ദക്ഷിണേന്ത്യയും കേരളവും' },
    hint: { en: 'Kerala, Tamil Nadu, Karnataka & Southern Ocean', ml: 'കേരളം, തമിഴ്നാട്, കർണാടക എന്നിവയുള്ള തെക്കൻ മുനമ്പ്' },
    color: 'from-emerald-400 to-green-600',
    slotIndex: 3,
  },
];
