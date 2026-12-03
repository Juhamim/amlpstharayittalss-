import { BilingualText } from '../types';

export interface FestivalItem {
  id: string;
  name: BilingualText;
  regionNote: BilingualText;
  description: BilingualText;
  traditionalFood: BilingualText;
  clothesAndFun: BilingualText;
  color: string;
}

export const FESTIVALS: FestivalItem[] = [
  {
    id: 'onam',
    name: { en: 'Onam', ml: 'ഓണം' },
    regionNote: { en: 'Harvest Festival of Kerala', ml: 'കേരളത്തിന്റെ വിളവെടുപ്പ് ഉത്സവം' },
    description: {
      en: 'Families arrange bright flower carpets (Athapookalam), wear crisp Kasavu clothes, swing high (Oonjal), and welcome King Mahabali!',
      ml: 'അത്തപ്പൂക്കളം ഒരുക്കിയും പുത്തൻ കോടിയുടുത്തും ഊഞ്ഞാലാടിയും കേരളം ഒന്നാകെ ഓണം ആഘോഷിക്കുന്നു.',
    },
    traditionalFood: { en: 'Onam Sadya & Payasam on Banana Leaf', ml: 'വാഴയിലയിൽ ഓണസദ്യയും പായസവും' },
    clothesAndFun: { en: 'Kasavu Mundu/Saree, Pookalam & Vallamkali', ml: 'കസവ് വസ്ത്രങ്ങൾ, പൂക്കളം, വള്ളംകളി' },
    color: 'from-amber-400 to-yellow-500',
  },
  {
    id: 'vishu',
    name: { en: 'Vishu', ml: 'വിഷു' },
    regionNote: { en: 'Kerala Harvest New Year', ml: 'കേരളത്തിന്റെ കാർഷിക പുതുവർഷം' },
    description: {
      en: 'Children wake up to see the golden Vishukkani—bright yellow Kanikonna flowers, fruits, mirror, and Nilavilakku—and receive Vishukkaineettam!',
      ml: 'കണിക്കൊന്നപ്പൂക്കളും പഴങ്ങളും നിലവിളക്കും അടങ്ങുന്ന വിഷുക്കണി കണ്ടും വിഷുക്കൈനീട്ടം വാങ്ങിയും വിഷു ആഘോഷിക്കുന്നു.',
    },
    traditionalFood: { en: 'Vishu Kanji & Sweet Sadya', ml: 'വിഷുക്കഞ്ഞിയും സദ്യയും' },
    clothesAndFun: { en: 'Golden Kanikonna & Sparklers', ml: 'കണിക്കൊന്നയും പൂത്തിരികളും' },
    color: 'from-yellow-400 to-amber-500',
  },
  {
    id: 'christmas',
    name: { en: 'Christmas', ml: 'ക്രിസ്മസ്' },
    regionNote: { en: 'Festival of Joy & Sharing', ml: 'സ്നേഹത്തിന്റെയും പങ്കുവയ്ക്കലിന്റെയും ഉത്സവം' },
    description: {
      en: 'Homes glow with bright Christmas stars, decorated evergreen trees, happy carol songs, and gifts from Santa!',
      ml: 'നക്ഷത്രവിളക്കുകളും ക്രിസ്മസ് ട്രീയും കരോൾ ഗാനങ്ങളും സമ്മാനങ്ങളുമായി ക്രിസ്മസ് ആഘോഷിക്കുന്നു.',
    },
    traditionalFood: { en: 'Plum Cake & Appam Stew', ml: 'പ്ലം കേക്കും അപ്പവും സ്റ്റ്യൂവും' },
    clothesAndFun: { en: 'Christmas Star, Carols & Crib', ml: 'ക്രിസ്മസ് നക്ഷത്രം, പുൽക്കൂട്, കരോൾ' },
    color: 'from-rose-400 to-red-600',
  },
  {
    id: 'eid',
    name: { en: 'Eid (Eid-ul-Fitr)', ml: 'ഈദ് (ചെറിയ പെരുന്നാൾ)' },
    regionNote: { en: 'Festival of Kindness & Brotherhood', ml: 'സ്നേഹത്തിന്റെയും സാഹോദര്യത്തിന്റെയും പെരുന്നാൾ' },
    description: {
      en: 'Spotting the new crescent moon begins a joyful day of prayers, new clothes, warm hugs ("Eid Mubarak!"), and sharing with neighbors!',
      ml: 'മാസപ്പിറവി കാണുന്നതോടെ പുത്തനുടുപ്പണിഞ്ഞും മധുരം പങ്കിട്ടും സ്നേഹം കൈമാറിയും പെരുന്നാൾ ആഘോഷിക്കുന്നു.',
    },
    traditionalFood: { en: 'Malabar Biryani & Sweet Sheer Khurma', ml: 'ബിരിയാണിയും മധുരമുള്ള സേമിയ പായസവും' },
    clothesAndFun: { en: 'New Festive Wear & Mehndi', ml: 'പുത്തൻ വസ്ത്രങ്ങളും മൈലാഞ്ചിയും' },
    color: 'from-emerald-400 to-teal-600',
  },
  {
    id: 'diwali',
    name: { en: 'Diwali', ml: 'ദീപാവലി' },
    regionNote: { en: 'Festival of Lights', ml: 'ദീപങ്ങളുടെ ഉത്സവം' },
    description: {
      en: 'Rows of little clay oil lamps (Diyas) and colorful floor Rangolis light up homes to celebrate goodness winning over darkness!',
      ml: 'മൺചിരാതുകൾ കൊളുത്തിയും രംഗോലി വരച്ചും തിന്മയ്ക്കു മേൽ നന്മയുടെ വിജയമായി ദീപാവലി ആഘോഷിക്കുന്നു.',
    },
    traditionalFood: { en: 'Golden Laddoo & Sweets', ml: 'ലഡുവും മധുരപലഹാരങ്ങളും' },
    clothesAndFun: { en: 'Clay Diyas & Rangoli Art', ml: 'മൺവിളക്കുകളും വർണ്ണ രംഗോലിയും' },
    color: 'from-orange-400 to-amber-600',
  },
  {
    id: 'holi',
    name: { en: 'Holi', ml: 'ഹോളി' },
    regionNote: { en: 'Festival of Colors & Spring', ml: 'നിറങ്ങളുടെയും വസന്തത്തിന്റെയും ഉത്സവം' },
    description: {
      en: 'Friends and families play safely with eco-friendly herbal colors (Gulal), sing joyful songs, and welcome bright spring!',
      ml: 'പല നിറത്തിലുള്ള പൊടികൾ വിതറിയും പാട്ടുപാടിയും വസന്തകാലത്തെ വരവേൽക്കുന്ന നിറങ്ങളുടെ ഉത്സവം.',
    },
    traditionalFood: { en: 'Sweet Gujiya & Cool Thandai', ml: 'ഗുജിയ മധുരവും പാനീയങ്ങളും' },
    clothesAndFun: { en: 'Rainbow Herbal Colors (Gulal)', ml: 'പ്രകൃതിദത്ത വർണ്ണപ്പൊടികൾ' },
    color: 'from-fuchsia-400 to-pink-600',
  },
  {
    id: 'pongal',
    name: { en: 'Pongal', ml: 'പൊങ്കൽ' },
    regionNote: { en: 'Tamil Harvest Thanksgiving', ml: 'തമിഴ്നാട്ടിലെ വിളവെടുപ്പ് ഉത്സവം' },
    description: {
      en: 'Farmers thank the Sun God, rain, and helpful cows by boiling fresh rice with milk and jaggery in decorated clay pots!',
      ml: 'സൂര്യനും മഴയ്ക്കും കന്നുകാലികൾക്കും നന്ദി പറഞ്ഞ് മൺകലത്തിൽ ശർക്കരയും അരിയും ചേർത്ത് പൊങ്കൽ തയ്യാറാക്കുന്നു.',
    },
    traditionalFood: { en: 'Sweet Pongal in Clay Pot & Sugarcane', ml: 'മൺകലത്തിലെ മധുരപ്പൊങ്കലും കരിമ്പും' },
    clothesAndFun: { en: 'Kolam Patterns & Sugarcane', ml: 'കോലം വരയ്ക്കലും കരിമ്പും' },
    color: 'from-lime-400 to-green-600',
  },
  {
    id: 'thrissur-pooram',
    name: { en: 'Thrissur Pooram', ml: 'തൃശ്ശൂർ പൂരം' },
    regionNote: { en: 'Grand Temple & Music Festival', ml: 'കലകളുടെയും മേളത്തിന്റെയും മഹോത്സവം' },
    description: {
      en: 'People from everywhere gather to watch the colorful Kudamattam parasol exchange and listen to rhythmic Panchavadyam music!',
      ml: 'വർണ്ണക്കുടകൾ മാറുന്ന കുടമാറ്റവും പഞ്ചവാദ്യത്തിന്റെ താളമേളവും കാണാൻ ജനലക്ഷങ്ങൾ എത്തുന്ന പൂരം.',
    },
    traditionalFood: { en: 'Festive Halwa & Banana Chips', ml: 'ഹൽവയും കായ വറുത്തതും' },
    clothesAndFun: { en: 'Kudamattam Umbrellas & Chenda Melam', ml: 'കുടമാറ്റവും ചെണ്ടമേളവും' },
    color: 'from-purple-400 to-indigo-600',
  },
];

export interface ArtFormItem {
  id: string;
  name: BilingualText;
  origin: BilingualText;
  clue: BilingualText;
  icon: string;
}

export const CULTURAL_ART_FORMS: ArtFormItem[] = [
  {
    id: 'kathakali',
    name: { en: 'Kathakali', ml: 'കഥകളി' },
    origin: { en: 'Kerala', ml: 'കേരളം' },
    clue: {
      en: 'Classical storytelling dance with bright green face paint, tall crown, and expressive hand mudras!',
      ml: 'പച്ച മുഖത്തെഴുത്തും വലിയ കിരീടവും മുദ്രകളുമുള്ള കേരളത്തിന്റെ ക്ലാസിക്കൽ നൃത്തനാടകം.',
    },
    icon: '🎭',
  },
  {
    id: 'mohiniyattam',
    name: { en: 'Mohiniyattam', ml: 'മോഹിനിയാട്ടം' },
    origin: { en: 'Kerala', ml: 'കേരളം' },
    clue: {
      en: 'Graceful classical dance in white-and-gold Kasavu saree swaying like coconut palms!',
      ml: 'വെള്ളയും സ്വർണ്ണക്കസവുമുള്ള വസ്ത്രം ധരിച്ച് തെങ്ങോലകൾ പോലെ ആടുന്ന ലാസ്യ നൃത്തം.',
    },
    icon: '💃',
  },
  {
    id: 'theyyam',
    name: { en: 'Theyyam', ml: 'തെയ്യം' },
    origin: { en: 'North Kerala', ml: 'വടക്കൻ കേരളം' },
    clue: {
      en: 'Vibrant folk art of Kannur & Kasaragod with towering red headdresses and chenda beats!',
      ml: 'കണ്ണൂരും കാസർഗോഡും കാണപ്പെടുന്ന വലിയ മുടിയും ചുവപ്പണിഞ്ഞ മുഖവുമുള്ള നാടൻ കല.',
    },
    icon: '🌺',
  },
  {
    id: 'bharatanatyam',
    name: { en: 'Bharatanatyam', ml: 'ഭരതനാട്യം' },
    origin: { en: 'Tamil Nadu / South India', ml: 'തമിഴ്നാട് / ദക്ഷിണേന്ത്യ' },
    clue: {
      en: 'One of India’s oldest classical dances with rhythmic ankle bells (Salangai) and bright silk costume.',
      ml: 'ചിലങ്ക കെട്ടി മനോഹരമായ ചുവടുകളോടെ അവതരിപ്പിക്കുന്ന പുരാതന ശാസ്ത്രീയ നൃത്തം.',
    },
    icon: '🪷',
  },
];

export interface InstrumentItem {
  id: string;
  name: BilingualText;
  type: BilingualText;
  description: BilingualText;
  soundType: 'chenda' | 'flute' | 'tabla' | 'veena';
}

export const TRADITIONAL_INSTRUMENTS: InstrumentItem[] = [
  {
    id: 'chenda',
    name: { en: 'Chenda', ml: 'ചെണ്ട' },
    type: { en: 'Kerala Percussion Drum', ml: 'കേരളത്തിലെ താളവാദ്യം' },
    description: {
      en: 'Cylindrical wooden drum played with two sticks during Pooram, Kathakali, and temple festivals!',
      ml: 'പൂരത്തിനും കഥകളിക്കും കോലുകൾ കൊണ്ട് കൊട്ടുന്ന കേരളത്തിന്റെ തനത് വാദ്യോപകരണം.',
    },
    soundType: 'chenda',
  },
  {
    id: 'bansuri',
    name: { en: 'Bamboo Flute (Odakkuzhal)', ml: 'ഓടക്കുഴൽ (ഫ്ലൂട്ട്)' },
    type: { en: 'Wind Instrument', ml: 'സുഷിര വാദ്യം' },
    description: {
      en: 'Sweet bamboo flute producing gentle, bird-like melodies when air is blown softly.',
      ml: 'മുളയിൽ നിർമ്മിച്ച, മധുരമുള്ള നാദം പൊഴിക്കുന്ന വാദ്യോപകരണം.',
    },
    soundType: 'flute',
  },
  {
    id: 'tabla',
    name: { en: 'Tabla', ml: 'തബല' },
    type: { en: 'Twin Hand Drums', ml: 'കൈകൊണ്ട് കൊട്ടുന്ന വാദ്യം' },
    description: {
      en: 'Pair of wooden and metal hand drums played with nimble fingers for Indian classical music!',
      ml: 'കൈവിരലുകൾ കൊണ്ട് താളം പിടിക്കുന്ന ഇരട്ട താളവാദ്യം.',
    },
    soundType: 'tabla',
  },
  {
    id: 'veena',
    name: { en: 'Saraswati Veena', ml: 'വീണ' },
    type: { en: 'String Instrument', ml: 'തന്ത്രി വാദ്യം' },
    description: {
      en: 'Ancient South Indian plucked string instrument known for soothing, joyful melodies.',
      ml: 'തന്ത്രികൾ മീട്ടി ശ്രുതിമധുരമായ സംഗീതം പൊഴിക്കുന്ന പുരാതന വാദ്യോപകരണം.',
    },
    soundType: 'veena',
  },
];
