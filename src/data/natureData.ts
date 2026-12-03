import { BilingualText } from '../types';

export interface NatureTopic {
  id: string;
  title: BilingualText;
  summary: BilingualText;
  keralaNote: BilingualText;
  illustrationId: string;
  color: string;
}

export const NATURE_TOPICS: NatureTopic[] = [
  {
    id: 'mountains-forests',
    title: { en: 'Mountains & Forests', ml: 'മലകളും കാടുകളും' },
    summary: {
      en: 'Tall mountains capture rain clouds and forests give us clean oxygen, fruits, shade, and homes for wildlife.',
      ml: 'ഉയർന്ന മലകൾ മഴമേഘങ്ങളെ തടഞ്ഞുനിർത്തുന്നു; കാടുകൾ ശുദ്ധവായുവും വന്യജീവികൾക്ക് വീടും നൽകുന്നു.',
    },
    keralaNote: {
      en: 'Kerala’s Western Ghats hold lush forests like Silent Valley and Periyar Tiger Reserve!',
      ml: 'കേരളത്തിലെ പശ്ചിമഘട്ടത്തിൽ സൈലന്റ് വാലിയും പെരിയാർ കടുവാ സങ്കേതവുമുണ്ട്.',
    },
    illustrationId: 'forest-mountain',
    color: 'from-emerald-400 to-green-600',
  },
  {
    id: 'rivers-oceans',
    title: { en: 'Rivers, Lakes & Oceans', ml: 'നദികളും കായലുകളും കടലും' },
    summary: {
      en: 'Freshwater rivers and lakes give water for drinking and farming, while salty oceans cover most of Earth!',
      ml: 'ശുദ്ധജല നദികളും തടാകങ്ങളും കുടിക്കാനും കൃഷിക്കും വെള്ളം നൽകുന്നു; സമുദ്രങ്ങൾ ഭൂമിയുടെ ഭൂരിഭാഗവും മൂടിയിരിക്കുന്നു.',
    },
    keralaNote: {
      en: 'Kerala has 44 sparkling rivers and famous backwater lakes like Vembanad and Ashtamudi.',
      ml: 'കേരളത്തിൽ 44 നദികളും വേമ്പനാട്, അഷ്ടമുടി തുടങ്ങിയ കായലുകളുമുണ്ട്.',
    },
    illustrationId: 'river-ocean',
    color: 'from-sky-400 to-blue-600',
  },
  {
    id: 'weather-seasons',
    title: { en: 'Weather & Seasons', ml: 'കാലാവസ്ഥയും ഋതുക്കളും' },
    summary: {
      en: 'Sunny summers warm the earth, monsoon rains fill ponds and rivers, and gentle breezes cool evenings.',
      ml: 'വേനൽക്കാലം ചൂടും മഴക്കാലം ജലസമൃദ്ധിയും നൽകുന്നു. കേരളത്തിൽ ഇടവപ്പാതിയും തുലാവർഷവും പ്രധാന മഴക്കാലങ്ങളാണ്.',
    },
    keralaNote: {
      en: 'Kerala welcomes monsoon rains every June, turning fields and coconut groves bright green!',
      ml: 'ജൂൺ മാസത്തിലെ മഴക്കാലം കേരളത്തെ പച്ചപ്പണിയിക്കുന്നു.',
    },
    illustrationId: 'weather-seasons',
    color: 'from-amber-400 to-orange-500',
  },
  {
    id: 'save-planet',
    title: { en: 'Protecting Our Environment', ml: 'പരിസ്ഥിതി സംരക്ഷണം' },
    summary: {
      en: 'Planting trees, saving water, using cloth bags, and throwing waste into bins keep our Earth smiling!',
      ml: 'മരങ്ങൾ നടുക, വെള്ളം പാഴാക്കാതിരിക്കുക, തുണിസഞ്ചി ഉപയോഗിക്കുക, മാലിന്യം വേർതിരിക്കുക എന്നിവ ഭൂമിയെ കാക്കുന്നു.',
    },
    keralaNote: {
      en: 'Keep Kerala’s rivers and beaches plastic-free so fishes and turtles stay safe!',
      ml: 'പ്ലാസ്റ്റിക് ഒഴിവാക്കി നമ്മുടെ പുഴകളും കടൽത്തീരങ്ങളും ശുചിയായി സൂക്ഷിക്കാം.',
    },
    illustrationId: 'planet-care',
    color: 'from-lime-400 to-teal-500',
  },
];

export interface EcoActionScenario {
  id: string;
  action: BilingualText;
  isEcoFriendly: boolean;
  feedback: BilingualText;
  icon: string;
}

export const ECO_SCENARIOS: EcoActionScenario[] = [
  {
    id: 'plant-sapling',
    action: { en: 'Planting a mango sapling in the school yard', ml: 'സ്കൂൾ മുറ്റത്ത് ഒരു മാവിൻതൈ നടുന്നു' },
    isEcoFriendly: true,
    feedback: {
      en: 'Trees clean the air, give cool shade, and invite birds!',
      ml: 'മരങ്ങൾ ശുദ്ധവായുവും തണലും പക്ഷികൾക്ക് കൂടൊരുക്കാൻ ഇടവും നൽകുന്നു!',
    },
    icon: '🌱',
  },
  {
    id: 'plastic-river',
    action: { en: 'Throwing plastic bottles into a river', ml: 'പ്ലാസ്റ്റിക് കുപ്പികൾ പുഴയിലേക്ക് വലിച്ചെറിയുന്നു' },
    isEcoFriendly: false,
    feedback: {
      en: 'Plastic pollutes clean rivers and harms fish! Always use a waste bin.',
      ml: 'പ്ലാസ്റ്റിക് പുഴയിലെ വെള്ളം മലിനമാക്കുകയും മീനുകൾക്ക് ദോഷം ചെയ്യുകയും ചെയ്യും.',
    },
    icon: '🚯',
  },
  {
    id: 'turn-off-tap',
    action: { en: 'Turning off the tap while brushing teeth', ml: 'പല്ല് തേക്കുമ്പോൾ ടാപ്പ് അടച്ചുവയ്ക്കുന്നു' },
    isEcoFriendly: true,
    feedback: {
      en: 'Awesome! Saving every drop of clean water protects our future.',
      ml: 'മിടുക്കൻ/മിടുക്കി! ഓരോ തുള്ളി ശുദ്ധജലവും വിലപ്പെട്ടതാണ്.',
    },
    icon: '💧',
  },
  {
    id: 'cloth-bag',
    action: { en: 'Carrying a reusable cloth bag to the shop', ml: 'കടയിലേക്ക് പോകുമ്പോൾ തുണിസഞ്ചി കരുതുന്നു' },
    isEcoFriendly: true,
    feedback: {
      en: 'Cloth bags can be used again and again instead of single-use plastic!',
      ml: 'തുണിസഞ്ചികൾ വീണ്ടും ഉപയോഗിക്കാം; പ്ലാസ്റ്റിക് മാലിന്യം കുറയ്ക്കാം!',
    },
    icon: '🛍️',
  },
  {
    id: 'leave-lights-on',
    action: { en: 'Leaving lights and fans on in an empty room', ml: 'ആളില്ലാത്ത മുറിയിൽ ലൈറ്റും ഫാനും ഇട്ടിട്ട് പോകുന്നു' },
    isEcoFriendly: false,
    feedback: {
      en: 'Remember to switch off lights and fans when leaving a room to save electricity!',
      ml: 'മുറിയിൽ നിന്ന് ഇറങ്ങുമ്പോൾ ലൈറ്റും ഫാനും അണയ്ക്കാൻ മറക്കരുത്.',
    },
    icon: '💡',
  },
  {
    id: 'burn-plastic',
    action: { en: 'Burning plastic wrappers in the backyard', ml: 'മുറ്റത്ത് പ്ലാസ്റ്റിക് കവറുകൾ കത്തിക്കുന്നു' },
    isEcoFriendly: false,
    feedback: {
      en: 'Burning plastic makes toxic smoke! Send clean plastic for recycling instead.',
      ml: 'പ്ലാസ്റ്റിക് കത്തിക്കുന്നത് വിഷപ്പുക ഉണ്ടാക്കും; ശുചിത്വ മിഷന് കൈമാറാം.',
    },
    icon: '💨',
  },
];

export type HabitatId = 'forest' | 'ocean' | 'desert' | 'river';

export interface AnimalHabitatItem {
  id: string;
  name: BilingualText;
  habitat: HabitatId;
  fact: BilingualText;
}

export const HABITATS: { id: HabitatId; label: BilingualText; color: string }[] = [
  { id: 'forest', label: { en: 'Forest', ml: 'കാട്' }, color: 'bg-emerald-500' },
  { id: 'ocean', label: { en: 'Ocean', ml: 'കടൽ / സമുദ്രം' }, color: 'bg-blue-500' },
  { id: 'desert', label: { en: 'Desert', ml: 'മരുഭൂമി' }, color: 'bg-amber-500' },
  { id: 'river', label: { en: 'River & Pond', ml: 'നദിയും കുളവും' }, color: 'bg-cyan-500' },
];

export const ANIMAL_HABITATS: AnimalHabitatItem[] = [
  {
    id: 'elephant',
    name: { en: 'Asian Elephant', ml: 'ആന' },
    habitat: 'forest',
    fact: {
      en: 'Elephants roam green Kerala forests and use their trunks to drink and gather leaves!',
      ml: 'കേരളത്തിലെ കാടുകളിൽ കൂട്ടമായി ജീവിക്കുന്ന കേരളത്തിന്റെ സംസ്ഥാന മൃഗമാണ് ആന.',
    },
  },
  {
    id: 'tiger',
    name: { en: 'Bengal Tiger', ml: 'കടുവ' },
    habitat: 'forest',
    fact: {
      en: 'Tigers live quietly in dense forests where striped coats hide them in tall grass.',
      ml: 'വരയുള്ള ശരീരവുമായി വനങ്ങളിൽ വസിക്കുന്ന നമ്മുടെ ദേശീയ മൃഗമാണ് കടുവ.',
    },
  },
  {
    id: 'whale',
    name: { en: 'Blue Whale', ml: 'നീലത്തിമിംഗലം' },
    habitat: 'ocean',
    fact: {
      en: 'The Blue Whale is the largest animal on Earth and swims across deep blue oceans!',
      ml: 'ഭൂമിയിലെ ഏറ്റവും വലിയ ജീവിയായ നീലത്തിമിംഗലം ആഴക്കടലിലാണ് ജീവിക്കുന്നത്.',
    },
  },
  {
    id: 'octopus',
    name: { en: 'Octopus', ml: 'നീരാളി (ഒക്ടോപ്പസ്)' },
    habitat: 'ocean',
    fact: {
      en: 'An octopus lives in the salty ocean and has 8 clever arms!',
      ml: 'എട്ട് കൈകളുള്ള നീരാളി കടലിലാണ് ജീവിക്കുന്നത്.',
    },
  },
  {
    id: 'camel',
    name: { en: 'Camel', ml: 'ഒട്ടകം' },
    habitat: 'desert',
    fact: {
      en: 'Known as the "Ship of the Desert", camels walk smoothly on hot sandy dunes!',
      ml: '"മരുഭൂമിയിലെ കപ്പൽ" എന്നറിയപ്പെടുന്ന ഒട്ടകം മണൽക്കാടുകളിൽ ജീവിക്കുന്നു.',
    },
  },
  {
    id: 'fennec-fox',
    name: { en: 'Desert Fox', ml: 'മരുഭൂമിയിലെ കുറുക്കൻ' },
    habitat: 'desert',
    fact: {
      en: 'Its big ears keep it cool under the warm desert sun!',
      ml: 'വലിയ ചെവികൾ മരുഭൂമിയിലെ ചൂട് കുറയ്ക്കാൻ ഇതിനെ സഹായിക്കുന്നു.',
    },
  },
  {
    id: 'crocodile',
    name: { en: 'River Crocodile', ml: 'മുതല' },
    habitat: 'river',
    fact: {
      en: 'Crocodiles rest along freshwater riverbanks and swim swiftly in rivers.',
      ml: 'നദികളിലും കായൽത്തീരങ്ങളിലും മുതലകൾ കാണപ്പെടുന്നു.',
    },
  },
  {
    id: 'frog',
    name: { en: 'Pond Frog', ml: 'തവള' },
    habitat: 'river',
    fact: {
      en: 'Frogs live near freshwater ponds and rivers, hopping on lotus leaves!',
      ml: 'ശുദ്ധജല കുളങ്ങളിലും നദീതീരങ്ങളിലുമാണ് തവളകൾ ജീവിക്കുന്നത്.',
    },
  },
];

export type WasteBinType = 'organic' | 'recyclable' | 'reusable';

export interface WasteItem {
  id: string;
  name: BilingualText;
  bin: WasteBinType;
  icon: string;
}

export const WASTE_BINS: { id: WasteBinType; label: BilingualText; color: string; hint: BilingualText }[] = [
  {
    id: 'organic',
    label: { en: 'Green Bin (Wet / Food Waste)', ml: 'പച്ച ബിൻ (ജൈവമാലിന്യം)' },
    color: 'from-emerald-500 to-green-600',
    hint: { en: 'Peels, leaves, leftover food → turns into compost!', ml: 'പഴത്തൊലി, ഇലകൾ, ഭക്ഷണാവശിഷ്ടം → വളമാകുന്നു!' },
  },
  {
    id: 'recyclable',
    label: { en: 'Blue Bin (Dry / Recyclable)', ml: 'നീല ബിൻ (പുനരുപയോഗിക്കാവുന്നത്)' },
    color: 'from-sky-500 to-blue-600',
    hint: { en: 'Clean paper, cardboard, plastic bottles, tin cans', ml: 'പേപ്പർ, കാർഡ്ബോർഡ്, പ്ലാസ്റ്റിക് കുപ്പികൾ' },
  },
  {
    id: 'reusable',
    label: { en: 'Yellow Bin (Donate / Reuse)', ml: 'മഞ്ഞ ബിൻ (വീണ്ടും ഉപയോഗിക്കാവുന്നത്)' },
    color: 'from-amber-400 to-orange-500',
    hint: { en: 'Old storybooks, good toys, cloth bags', ml: 'പഴയ കഥാപുസ്തകങ്ങൾ, കളിപ്പാട്ടങ്ങൾ, തുണിസഞ്ചികൾ' },
  },
];

export const WASTE_ITEMS: WasteItem[] = [
  { id: 'banana-peel', name: { en: 'Banana Peel', ml: 'പഴത്തൊലി' }, bin: 'organic', icon: '🍌' },
  { id: 'dry-leaves', name: { en: 'Fallen Leaves', ml: 'ഉണങ്ങിയ ഇലകൾ' }, bin: 'organic', icon: '🍂' },
  { id: 'apple-core', name: { en: 'Fruit Scraps', ml: 'പഴത്തിന്റെ അവശിഷ്ടം' }, bin: 'organic', icon: '🍎' },
  { id: 'newspaper', name: { en: 'Old Newspaper', ml: 'പഴയ പത്രം' }, bin: 'recyclable', icon: '📰' },
  { id: 'water-bottle', name: { en: 'Clean Plastic Bottle', ml: 'പ്ലാസ്റ്റിക് കുപ്പി' }, bin: 'recyclable', icon: '🧴' },
  { id: 'cardboard', name: { en: 'Cardboard Box', ml: 'കാർഡ്ബോർഡ് പെട്ടി' }, bin: 'recyclable', icon: '📦' },
  { id: 'old-toys', name: { en: 'Good Spare Toys', ml: 'പഴയ നല്ല കളിപ്പാട്ടം' }, bin: 'reusable', icon: '🧸' },
  { id: 'story-book', name: { en: 'Read Storybooks', ml: 'വായിച്ച കഥാപുസ്തകം' }, bin: 'reusable', icon: '📚' },
];

export interface NatureTreasureObject {
  id: string;
  name: BilingualText;
  clue: BilingualText;
  xPercent: number;
  yPercent: number;
  radiusPercent: number;
}

export const NATURE_TREASURE_OBJECTS: NatureTreasureObject[] = [
  {
    id: 'sun',
    name: { en: 'Smiling Sun', ml: 'സൂര്യൻ' },
    clue: { en: 'Gives light and warmth in the top sky', ml: 'ആകാശത്ത് പ്രകാശം പരത്തുന്നു' },
    xPercent: 84,
    yPercent: 18,
    radiusPercent: 10,
  },
  {
    id: 'hornbill',
    name: { en: 'Great Hornbill', ml: 'മലമുഴക്കി വേഴാമ്പൽ' },
    clue: { en: 'Kerala’s state bird perched on the tall tree!', ml: 'കേരളത്തിന്റെ സംസ്ഥാന പക്ഷി മരക്കൊമ്പിൽ ഇരിക്കുന്നു!' },
    xPercent: 22,
    yPercent: 32,
    radiusPercent: 10,
  },
  {
    id: 'waterfall',
    name: { en: 'Mountain Waterfall', ml: 'വെള്ളച്ചാട്ടം' },
    clue: { en: 'Sparkling water cascading down the green hills', ml: 'കുന്നിൻ മുകളിൽ നിന്ന് താഴേക്ക് പതിക്കുന്ന വെള്ളം' },
    xPercent: 52,
    yPercent: 45,
    radiusPercent: 11,
  },
  {
    id: 'elephant',
    name: { en: 'Baby Elephant', ml: 'കുഞ്ഞൻ ആന' },
    clue: { en: 'Drinking fresh water near the river bend', ml: 'പുഴയോരത്ത് വെള്ളം കുടിക്കുന്ന കുഞ്ഞൻ ആന' },
    xPercent: 72,
    yPercent: 68,
    radiusPercent: 11,
  },
  {
    id: 'butterfly',
    name: { en: 'Colorful Butterfly', ml: 'ചിത്രശലഭം' },
    clue: { en: 'Fluttering near wildflowers on the left meadow', ml: 'ഇടതുവശത്തെ പൂക്കൾക്ക് അടുത്ത് പറക്കുന്നു' },
    xPercent: 15,
    yPercent: 72,
    radiusPercent: 9,
  },
  {
    id: 'lotus',
    name: { en: 'Pink Lotus', ml: 'താമരപ്പൂവ്' },
    clue: { en: 'Blooming gently on the blue pond water', ml: 'നീലക്കുളത്തിൽ വിടർന്നു നിൽക്കുന്ന പൂവ്' },
    xPercent: 42,
    yPercent: 82,
    radiusPercent: 10,
  },
];
