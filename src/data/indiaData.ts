import { BilingualText } from '../types';

export interface IndiaGeoFeature {
  id: string;
  category: 'capital' | 'mountain' | 'river' | 'desert' | 'coast' | 'neighbor' | 'region';
  title: BilingualText;
  fact: BilingualText;
  x: number;
  y: number;
  color: string;
}

export const INDIA_GEO_FEATURES: IndiaGeoFeature[] = [
  {
    id: 'new-delhi',
    category: 'capital',
    title: { en: 'New Delhi (Capital)', ml: 'ന്യൂഡൽഹി (തലസ്ഥാനം)' },
    fact: {
      en: 'New Delhi is the Capital City of India! India Gate, Red Fort, and Rashtrapati Bhavan are here.',
      ml: 'ഇന്ത്യയുടെ തലസ്ഥാന നഗരമാണ് ന്യൂഡൽഹി. ഇന്ത്യ ഗേറ്റും ചെങ്കോട്ടയും ഇവിടെയാണ്.',
    },
    x: 196,
    y: 142,
    color: '#ef4444',
  },
  {
    id: 'himalayas',
    category: 'mountain',
    title: { en: 'The Mighty Himalayas', ml: 'ഹിമാലയ പർവതനിരകൾ' },
    fact: {
      en: 'The snow-covered Himalayas stand like a giant crown on the northern border of India!',
      ml: 'ഇന്ത്യയുടെ വടക്ക് ഭാഗത്ത് മഞ്ഞുമൂടിയ ഹിമാലയ പർവതനിരകൾ കാവൽ നിൽക്കുന്നു.',
    },
    x: 215,
    y: 78,
    color: '#38bdf8',
  },
  {
    id: 'thar-desert',
    category: 'desert',
    title: { en: 'Thar Desert (Rajasthan)', ml: 'താർ മരുഭൂമി (രാജസ്ഥാൻ)' },
    fact: {
      en: 'The Great Indian Thar Desert in Rajasthan is golden sand dunes where camels travel!',
      ml: 'രാജസ്ഥാനിലെ താർ മരുഭൂമി സ്വർണ്ണനിറമുള്ള മണൽക്കുന്നുകളും ഒട്ടകങ്ങളും നിറഞ്ഞതാണ്.',
    },
    x: 132,
    y: 168,
    color: '#f59e0b',
  },
  {
    id: 'ganga-plains',
    category: 'river',
    title: { en: 'River Ganga & Northern Plains', ml: 'ഗംഗാ നദിയും ഉത്തരേന്ത്യൻ സമതലവും' },
    fact: {
      en: 'River Ganga flows from the Himalayas through fertile green plains toward the Bay of Bengal.',
      ml: 'ഹിമാലയത്തിൽ നിന്ന് ഉത്ഭവിക്കുന്ന ഗംഗാ നദി ഫലഭൂയിഷ്ഠമായ സമതലങ്ങളിലൂടെ ഒഴുകുന്നു.',
    },
    x: 256,
    y: 162,
    color: '#0ea5e9',
  },
  {
    id: 'deccan-plateau',
    category: 'region',
    title: { en: 'Deccan Plateau & Central India', ml: 'ഡെക്കാൻ പീഠഭൂമി' },
    fact: {
      en: 'Southern and central India sits on the rocky, mineral-rich Deccan Plateau!',
      ml: 'മധ്യ-ദക്ഷിണ ഇന്ത്യയിൽ വ്യാപിച്ചുകിടക്കുന്ന ഉയർന്ന പ്രദേശമാണ് ഡെക്കാൻ പീഠഭൂമി.',
    },
    x: 195,
    y: 278,
    color: '#a855f7',
  },
  {
    id: 'coastal-kerala',
    category: 'coast',
    title: { en: 'Coastal Regions & Kerala', ml: 'തീരപ്രദേശങ്ങളും കേരളവും' },
    fact: {
      en: 'India is a peninsula surrounded by the Arabian Sea (West), Bay of Bengal (East), and Indian Ocean (South)!',
      ml: 'പടിഞ്ഞാറ് അറബിക്കടലും കിഴക്ക് ബംഗാൾ ഉൾക്കടലും തെക്ക് ഇന്ത്യൻ മഹാസമുദ്രവും ഇന്ത്യയെ ചുറ്റിയിരിക്കുന്നു.',
    },
    x: 162,
    y: 368,
    color: '#10b981',
  },
  {
    id: 'northeast',
    category: 'region',
    title: { en: 'North-East Seven Sisters', ml: 'വടക്കുകിഴക്കൻ സംസ്ഥാനങ്ങൾ' },
    fact: {
      en: 'India’s North-East has green hills, River Brahmaputra, and unique cultural dances!',
      ml: 'ബ്രഹ്മപുത്ര നദിയും പച്ചപ്പ് നിറഞ്ഞ കുന്നുകളും വടക്കുകിഴക്കൻ ഇന്ത്യയെ മനോഹരമാക്കുന്നു.',
    },
    x: 342,
    y: 158,
    color: '#22c55e',
  },
  {
    id: 'islands',
    category: 'coast',
    title: { en: 'Lakshadweep & Andaman Islands', ml: 'ലക്ഷദ്വീപും ആൻഡമാൻ ദ്വീപുകളും' },
    fact: {
      en: 'India also has lovely island Union Territories: Lakshadweep in the West and Andaman & Nicobar in the East!',
      ml: 'അറബിക്കടലിലെ ലക്ഷദ്വീപും ബംഗാൾ ഉൾക്കടലിലെ ആൻഡമാൻ നിക്കോബാറും ഇന്ത്യയുടെ ദ്വീപുകളാണ്.',
    },
    x: 348,
    y: 365,
    color: '#06b6d4',
  },
];

export const INDIA_NEIGHBORS = [
  { name: { en: 'Nepal', ml: 'നേപ്പാൾ' }, direction: { en: 'North', ml: 'വടക്ക്' } },
  { name: { en: 'Bhutan', ml: 'ഭൂട്ടാൻ' }, direction: { en: 'North-East', ml: 'വടക്കുകിഴക്ക്' } },
  { name: { en: 'Bangladesh', ml: 'ബംഗ്ലാദേശ്' }, direction: { en: 'East', ml: 'കിഴക്ക്' } },
  { name: { en: 'Sri Lanka', ml: 'ശ്രീലങ്ക' }, direction: { en: 'South (Island)', ml: 'തെക്ക്' } },
  { name: { en: 'Myanmar', ml: 'മ്യാൻമർ' }, direction: { en: 'East', ml: 'കിഴക്ക്' } },
  { name: { en: 'Pakistan', ml: 'പാകിസ്താൻ' }, direction: { en: 'North-West', ml: 'വടക്കുപടിഞ്ഞാറ്' } },
  { name: { en: 'China', ml: 'ചൈന' }, direction: { en: 'North', ml: 'വടക്ക്' } },
  { name: { en: 'Maldives', ml: 'മാലദ്വീപ്' }, direction: { en: 'South-West', ml: 'തെക്കുപടിഞ്ഞാറ്' } },
];

export interface NationalSymbolCard {
  id: string;
  symbolType: BilingualText;
  title: BilingualText;
  fact: BilingualText;
  illustrationId: string;
  accentColor: string;
}

export const NATIONAL_SYMBOLS: NationalSymbolCard[] = [
  {
    id: 'flag',
    symbolType: { en: 'National Flag', ml: 'ദേശീയ പതാക' },
    title: { en: 'Tiranga (Tricolour)', ml: 'ത്രിവർണ്ണ പതാക' },
    fact: {
      en: 'Saffron (courage), White (peace & truth) with navy blue Ashoka Chakra (24 spokes), and Green (growth).',
      ml: 'കുങ്കുമം (ധൈര്യം), വെള്ള (സമാധാനം, 24 ആരക്കാലുകളുള്ള അശോകചക്രം), പച്ച (സമൃദ്ധി) എന്നിവയാണ് നിറങ്ങൾ.',
    },
    illustrationId: 'flag',
    accentColor: 'from-orange-400 via-white to-green-500',
  },
  {
    id: 'tiger',
    symbolType: { en: 'National Animal', ml: 'ദേശീയ മൃഗം' },
    title: { en: 'Royal Bengal Tiger', ml: 'കടുവ (ബംഗാൾ ടൈഗർ)' },
    fact: {
      en: 'The strong and graceful Bengal Tiger with orange coat and dark stripes represents power and wildlife care.',
      ml: 'കരുത്തിന്റെയും വന്യജീവി സംരക്ഷണത്തിന്റെയും പ്രതീകമായ കടുവയാണ് നമ്മുടെ ദേശീയ മൃഗം.',
    },
    illustrationId: 'tiger',
    accentColor: 'from-amber-400 to-orange-500',
  },
  {
    id: 'peacock',
    symbolType: { en: 'National Bird', ml: 'ദേശീയ പക്ഷി' },
    title: { en: 'Indian Peacock', ml: 'മയിൽ' },
    fact: {
      en: 'The colorful Indian Peacock dances joyfully when dark rain clouds arrive!',
      ml: 'മഴമേഘങ്ങൾ കാണുമ്പോൾ പീലി വിടർത്തി ആടുന്ന സുന്ദരമായ മയിലാണ് ദേശീയ പക്ഷി.',
    },
    illustrationId: 'peacock',
    accentColor: 'from-cyan-400 to-blue-600',
  },
  {
    id: 'lotus',
    symbolType: { en: 'National Flower', ml: 'ദേശീയ പുഷ്പം' },
    title: { en: 'Sacred Pink Lotus', ml: 'താമര' },
    fact: {
      en: 'The Lotus blooms bright and clean above pond water, standing for purity and knowledge.',
      ml: 'ചെളിയിലും തെളിഞ്ഞ വെള്ളത്തിലും വിടർന്നു നിൽക്കുന്ന താമര നന്മയുടെയും അറിവിന്റെയും പ്രതീകമാണ്.',
    },
    illustrationId: 'lotus',
    accentColor: 'from-pink-400 to-rose-500',
  },
  {
    id: 'anthem',
    symbolType: { en: 'National Anthem', ml: 'ദേശീയ ഗാനം' },
    title: { en: 'Jana Gana Mana', ml: 'ജനഗണമന' },
    fact: {
      en: 'Written by Gurudev Rabindranath Tagore! We stand in respectful attention for 52 seconds when it plays.',
      ml: 'രവീന്ദ്രനാഥ ടാഗോർ രചിച്ച "ജനഗണമന" ആണ് നമ്മുടെ ദേശീയ ഗാനം. 52 സെക്കൻഡ് സമയമാണ് ആലാപനം.',
    },
    illustrationId: 'anthem',
    accentColor: 'from-indigo-400 to-purple-500',
  },
  {
    id: 'emblem',
    symbolType: { en: 'National Emblem', ml: 'ദേശീയ മുദ്ര' },
    title: { en: 'Lion Capital of Ashoka', ml: 'അശോക സ്തംഭം (നാല് സിംഹങ്ങൾ)' },
    fact: {
      en: 'Inspired by Emperor Ashoka’s pillar at Sarnath, with "Satyameva Jayate" (Truth Alone Triumphs) below!',
      ml: 'സാരാനാഥിലെ അശോക സ്തംഭത്തിൽ നിന്നെടുത്ത മുദ്രയിൽ "സത്യമേവ ജയതേ" (സത്യം മാത്രം വിജയിക്കുന്നു) എന്ന് എഴുതിയിരിക്കുന്നു.',
    },
    illustrationId: 'emblem',
    accentColor: 'from-yellow-500 to-amber-600',
  },
];

export interface MonumentCard {
  id: string;
  name: BilingualText;
  city: BilingualText;
  description: BilingualText;
  clue: BilingualText;
  illustrationId: string;
}

export const INDIA_MONUMENTS: MonumentCard[] = [
  {
    id: 'taj-mahal',
    name: { en: 'Taj Mahal', ml: 'താജ്മഹൽ' },
    city: { en: 'Agra, Uttar Pradesh', ml: 'ആഗ്ര, ഉത്തർപ്രദേശ്' },
    description: {
      en: 'A gleaming white marble monument with a huge onion dome and four tall minarets on the Yamuna river!',
      ml: 'യമുനാ നദിക്കരയിൽ വെണ്ണക്കല്ലിൽ നിർമ്മിച്ച ലോകാത്ഭുതമാണ് താജ്മഹൽ.',
    },
    clue: {
      en: 'Famous white marble wonder on the banks of River Yamuna in Agra.',
      ml: 'ആഗ്രയിൽ വെണ്ണക്കല്ലിൽ നിർമ്മിച്ച പ്രശസ്തമായ ലോകാത്ഭുതം.',
    },
    illustrationId: 'taj-mahal',
  },
  {
    id: 'red-fort',
    name: { en: 'Red Fort (Lal Qila)', ml: 'ചെങ്കോട്ട' },
    city: { en: 'Delhi', ml: 'ഡൽഹി' },
    description: {
      en: 'Made of majestic red sandstone! The Prime Minister hoists the Indian flag here every Independence Day.',
      ml: 'ചുവന്ന മണൽക്കല്ലിൽ നിർമ്മിച്ച കോട്ട! സ്വാതന്ത്ര്യദിനത്തിൽ ഇവിടെ ദേശീയ പതാക ഉയർത്തുന്നു.',
    },
    clue: {
      en: 'Red sandstone fort in Delhi where the National Flag is hoisted on August 15.',
      ml: 'ആഗസ്റ്റ് 15-ന് ദേശീയ പതാക ഉയർത്തുന്ന ഡൽഹിയിലെ ചുവന്ന കോട്ട.',
    },
    illustrationId: 'red-fort',
  },
  {
    id: 'india-gate',
    name: { en: 'India Gate', ml: 'ഇന്ത്യ ഗേറ്റ്' },
    city: { en: 'New Delhi', ml: 'ന്യൂഡൽഹി' },
    description: {
      en: 'A tall golden-stone victory arch in the heart of New Delhi surrounded by green lawns.',
      ml: 'ന്യൂഡൽഹിയുടെ ഹൃദയഭാഗത്ത് നിൽക്കുന്ന വലിയ സ്മാരക കവാടമാണ് ഇന്ത്യ ഗേറ്റ്.',
    },
    clue: {
      en: 'Tall stone arch in New Delhi surrounded by lovely gardens.',
      ml: 'ന്യൂഡൽഹിയിലെ പച്ചപ്പുല്ലുകൾക്ക് നടുവിലുള്ള ഉയർന്ന കവാട സ്മാരകം.',
    },
    illustrationId: 'india-gate',
  },
  {
    id: 'qutub-minar',
    name: { en: 'Qutub Minar', ml: 'കുത്തബ് മിനാർ' },
    city: { en: 'Delhi', ml: 'ഡൽഹി' },
    description: {
      en: 'A super tall carved red-and-buff brick victory tower rising high into the sky in Delhi!',
      ml: 'ഡൽഹിയിലെ ആകാശം മുട്ടെ ഉയർന്നു നിൽക്കുന്ന ചരിത്രപ്രസിദ്ധമായ ഗോപുരം.',
    },
    clue: {
      en: 'Very tall ancient brick minaret tower in Delhi with carved balconies.',
      ml: 'ഡൽഹിയിലെ കൊത്തുപണികളുള്ള ഏറ്റവും ഉയരം കൂടിയ പുരാതന ഗോപുരം.',
    },
    illustrationId: 'qutub-minar',
  },
  {
    id: 'gateway-of-india',
    name: { en: 'Gateway of India', ml: 'ഗേറ്റ്‌വേ ഓഫ് ഇന്ത്യ' },
    city: { en: 'Mumbai, Maharashtra', ml: 'മുംബൈ, മഹാരാഷ്ട്ര' },
    description: {
      en: 'A grand coastal archway standing right next to the Arabian Sea in Mumbai!',
      ml: 'മുംബൈയിൽ അറബിക്കടലിനോട് ചേർന്ന് നിൽക്കുന്ന മനോഹരമായ പ്രവേശന കവാടം.',
    },
    clue: {
      en: 'Grand archway standing beside the Arabian Sea harbour in Mumbai.',
      ml: 'മുംബൈ കടൽത്തീരത്ത് നിൽക്കുന്ന പ്രശസ്തമായ സ്മാരക കവാടം.',
    },
    illustrationId: 'gateway-of-india',
  },
  {
    id: 'charminar',
    name: { en: 'Charminar', ml: 'ചാർമിനാർ' },
    city: { en: 'Hyderabad, Telangana', ml: 'ഹൈദരാബാദ്, തെലങ്കാന' },
    description: {
      en: 'Famous monument with FOUR graceful minarets and arches at the center of Hyderabad!',
      ml: 'നാല് മനോഹരമായ മിനാരങ്ങളുള്ള ഹൈദരാബാദിലെ പ്രശസ്ത സ്മാരകം.',
    },
    clue: {
      en: 'Its name means "Four Towers" and stands in the heart of Hyderabad.',
      ml: 'നാല് മിനാരങ്ങൾ എന്നർത്ഥം വരുന്ന ഹൈദരാബാദിലെ സ്മാരകം.',
    },
    illustrationId: 'charminar',
  },
  {
    id: 'mysore-palace',
    name: { en: 'Mysore Palace', ml: 'മൈസൂർ കൊട്ടാരം' },
    city: { en: 'Mysuru, Karnataka', ml: 'മൈസൂരു, കർണാടക' },
    description: {
      en: 'A fairy-tale royal palace with colorful domes that glows with thousands of golden lights at night!',
      ml: 'രാത്രിയിൽ ആയിരക്കണക്കിന് വിളക്കുകളിൽ തിളങ്ങുന്ന മനോഹരമായ രാജകൊട്ടാരം.',
    },
    clue: {
      en: 'Royal palace in Karnataka famous for glowing with thousands of lights during Dasara.',
      ml: 'ദസറ ഉത്സവത്തിന് ആയിരക്കണക്കിന് വിളക്കുകളാൽ തിളങ്ങുന്ന കർണാടകയിലെ കൊട്ടാരം.',
    },
    illustrationId: 'mysore-palace',
  },
  {
    id: 'konark-sun-temple',
    name: { en: 'Konark Sun Temple', ml: 'കൊണാർക്ക് സൂര്യക്ഷേത്രം' },
    city: { en: 'Konark, Odisha', ml: 'കൊണാർക്ക്, ഒഡീഷ' },
    description: {
      en: 'Built like a giant stone chariot of the Sun God with 24 beautifully carved stone wheels!',
      ml: '24 കൊത്തുപണി ചെയ്ത കൽച്ചക്രങ്ങളുള്ള സൂര്യഭഗവാന്റെ രഥത്തിന്റെ രൂപത്തിലുള്ള ക്ഷേത്രം.',
    },
    clue: {
      en: 'Shaped like a massive stone chariot with carved wheels in Odisha.',
      ml: 'ഒഡീഷയിൽ കൽച്ചക്രങ്ങളുള്ള വലിയ രഥത്തിന്റെ ആകൃതിയിലുള്ള സ്മാരകം.',
    },
    illustrationId: 'konark-sun-temple',
  },
];
