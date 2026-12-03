import { BilingualText } from '../types';

export interface HistoryTopicCard {
  id: string;
  title: BilingualText;
  description: BilingualText;
  illustrationId: string;
}

export const HISTORY_TOPICS: HistoryTopicCard[] = [
  {
    id: 'what-is-history',
    title: { en: 'What is History?', ml: 'എന്താണ് ചരിത്രം?' },
    description: {
      en: 'History is the true story of how people lived, built homes, cooked food, and invented useful things long ago!',
      ml: 'പണ്ടുകാലത്ത് മനുഷ്യർ എങ്ങനെ ജീവിച്ചു, വീടുകൾ പണിതു, പുതിയ കാര്യങ്ങൾ കണ്ടുപിടിച്ചു എന്നതിന്റെ യഥാർത്ഥ കഥയാണ് ചരിത്രം!',
    },
    illustrationId: 'ancient-scroll',
  },
  {
    id: 'early-shelters',
    title: { en: 'Early Homes & Shelters', ml: 'ആദ്യകാല വീടുകൾ' },
    description: {
      en: 'Early humans first sheltered in natural caves, then built mud huts with thatched palm or straw roofs!',
      ml: 'ആദ്യകാല മനുഷ്യർ ഗുഹകളിലും പിന്നീട് മണ്ണും ഓലയും കൊണ്ടുള്ള കുടിലുകളിലുമാണ് താമസിച്ചിരുന്നത്.',
    },
    illustrationId: 'early-hut',
  },
  {
    id: 'old-inventions',
    title: { en: 'Great Old Inventions', ml: 'പഴയ കണ്ടുപിടുത്തങ്ങൾ' },
    description: {
      en: 'Making fire, shaping clay pots, and inventing the wooden wheel changed human life forever!',
      ml: 'തീ കത്തിക്കലും ചക്രത്തിന്റെ കണ്ടുപിടുത്തവും മൺപാത്ര നിർമ്മാണവും മനുഷ്യജീവിതം മാറ്റിമറിച്ചു.',
    },
    illustrationId: 'wooden-wheel',
  },
  {
    id: 'traditional-work',
    title: { en: 'Traditional Occupations', ml: 'പരമ്പരാഗത തൊഴിലുകൾ' },
    description: {
      en: 'Potters, weavers, blacksmiths, farmers, and carpenters made everyday tools, cloth, and houses by hand.',
      ml: 'കുശവൻ, നെയ്ത്തുകാരൻ, കൊല്ലൻ, കർഷകൻ, ആശാരി തുടങ്ങിയവർ കൈകൊണ്ട് നിത്യോപയോഗ വസ്തുക്കൾ ഉണ്ടാക്കിയിരുന്നു.',
    },
    illustrationId: 'potter-wheel',
  },
];

export interface TimeTravellerStop {
  id: string;
  eraLabel: BilingualText;
  title: BilingualText;
  story: BilingualText;
  fact: BilingualText;
  illustrationId: string;
  question: {
    prompt: BilingualText;
    options: BilingualText[];
    correctIndex: number;
    explanation: BilingualText;
  };
}

export const TIME_TRAVELLER_STOPS: TimeTravellerStop[] = [
  {
    id: 'ancient-village',
    eraLabel: { en: 'Stop 1 • Long Ago', ml: 'സ്റ്റോപ്പ് 1 • പണ്ടുകാലം' },
    title: { en: 'Ancient Village', ml: 'പ്രാചീന ഗ്രാമം' },
    story: {
      en: 'Chinnu lands near quiet riverbanks where families grew millet and rice, shared water, and used stone tools.',
      ml: 'പുഴയോരത്തെ ഒരു പ്രാചീന ഗ്രാമത്തിലേക്ക് ചിന്നു എത്തി! അവിടെ ആളുകൾ കൃഷി ചെയ്തും കല്ലുകൊണ്ടുള്ള ആയുധങ്ങൾ ഉപയോഗിച്ചും ജീവിച്ചു.',
    },
    fact: {
      en: 'Early villages grew near rivers because rivers gave fresh drinking water and rich soil for farming.',
      ml: 'കുടിവെള്ളവും കൃഷിക്ക് നല്ല മണ്ണും ലഭിക്കുന്നതിനാൽ പഴയ ഗ്രാമങ്ങൾ നദീതീരങ്ങളിലാണ് വളർന്നത്.',
    },
    illustrationId: 'ancient-village',
    question: {
      prompt: {
        en: 'Why did early people build villages near rivers?',
        ml: 'ആദ്യകാല മനുഷ്യർ നദികൾക്ക് അടുത്ത് ഗ്രാമങ്ങൾ സ്ഥാപിച്ചത് എന്തുകൊണ്ട്?',
      },
      options: [
        { en: 'For water and fertile soil for farming', ml: 'വെള്ളത്തിനും കൃഷിക്ക് അനുയോജ്യമായ മണ്ണിനും വേണ്ടി' },
        { en: 'To ride airplanes', ml: 'വിമാനം ഓടിക്കാൻ' },
        { en: 'To buy televisions', ml: 'ടെലിവിഷൻ വാങ്ങാൻ' },
        { en: 'To use Wi-Fi', ml: 'ഇന്റർനെറ്റ് ഉപയോഗിക്കാൻ' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Rivers provided water for drinking, cooking, and growing crops!',
        ml: 'കുടിക്കാനും കൃഷിക്കും വെള്ളം അനിവാര്യമായിരുന്നു.',
      },
    },
  },
  {
    id: 'kerala-nalukettu',
    eraLabel: { en: 'Stop 2 • Traditional Kerala', ml: 'സ്റ്റോപ്പ് 2 • പഴയ കേരളം' },
    title: { en: 'Traditional Kerala Home (Nalukettu)', ml: 'പഴയ കേരള വീട് (നാലുകെട്ട്)' },
    story: {
      en: 'Inside a cool Nalukettu house with a sunny open courtyard (Nadumuttam), rainwater falls inside and wooden pillars keep rooms breezy!',
      ml: 'നടുമുറ്റമുള്ള തണുത്ത നാലുകെട്ടിലേക്ക് ചിന്നു കയറി! മരം കൊണ്ടുള്ള തൂണുകളും ഓടിട്ട മേൽക്കൂരയും വീടിന് തണുപ്പ് നൽകുന്നു.',
    },
    fact: {
      en: 'Traditional Kerala homes used clay tiles, laterite stones, and an open central courtyard for fresh air and light.',
      ml: 'വെട്ടുകല്ലും തടിയും ഓടുകളും നടുമുറ്റവും പഴയ കേരളീയ വീടുകളുടെ പ്രത്യേകതയായിരുന്നു.',
    },
    illustrationId: 'kerala-nalukettu',
    question: {
      prompt: {
        en: 'What is the open sunny courtyard at the center of a traditional Nalukettu called?',
        ml: 'നാലുകെട്ടിന്റെ നടുവിലുള്ള തുറന്ന മുറ്റത്തിന് പറയുന്ന പേര് എന്ത്?',
      },
      options: [
        { en: 'Nadumuttam', ml: 'നടുമുറ്റം' },
        { en: 'Railway Station', ml: 'റെയിൽവേ സ്റ്റേഷൻ' },
        { en: 'Lighthouse', ml: 'ലൈറ്റ് ഹൗസ്' },
        { en: 'Shopping Mall', ml: 'ഷോപ്പിംഗ് മാൾ' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Nadumuttam lets sunlight, fresh air, and gentle Kerala rain enter the heart of the house!',
        ml: 'സൂര്യപ്രകാശവും ശുദ്ധവായുവും മഴയും വീടിനുള്ളിലേക്ക് വരാൻ നടുമുറ്റം സഹായിക്കുന്നു.',
      },
    },
  },
  {
    id: 'old-marketplace',
    eraLabel: { en: 'Stop 3 • Spice Trade', ml: 'സ്റ്റോപ്പ് 3 • പഴയ കാലം' },
    title: { en: 'Old Marketplace (Angadi)', ml: 'പഴയ അങ്ങാടി' },
    story: {
      en: 'Bustling wooden stalls smell of black pepper, cardamom, coconuts, and bananas! People traded goods using coins and barter.',
      ml: 'കുരുമുളകും ഏലക്കായും തേങ്ങയും പഴങ്ങളും വിൽക്കുന്ന പഴയ അങ്ങാടിയിൽ ചിന്നു എത്തി!',
    },
    fact: {
      en: 'Long before paper money, people exchanged goods directly (barter) or used small copper and gold coins.',
      ml: 'പണം വരുന്നതിന് മുമ്പ് സാധനങ്ങൾക്ക് പകരം സാധനങ്ങൾ കൈമാറുന്ന ബാർട്ടർ സമ്പ്രദായം ഉണ്ടായിരുന്നു.',
    },
    illustrationId: 'old-marketplace',
    question: {
      prompt: {
        en: 'Before modern money, how did people trade goods with each other?',
        ml: 'പണം കണ്ടുപിടിക്കുന്നതിന് മുമ്പ് ആളുകൾ സാധനങ്ങൾ വാങ്ങിയിരുന്നത് എങ്ങനെ?',
      },
      options: [
        { en: 'By exchanging goods for goods (Barter)', ml: 'സാധനങ്ങൾക്ക് പകരം സാധനങ്ങൾ കൈമാറി (ബാർട്ടർ)' },
        { en: 'By scanning QR codes', ml: 'ക്യു.ആർ കോഡ് സ്കാൻ ചെയ്ത്' },
        { en: 'Using credit cards', ml: 'ക്രെഡിറ്റ് കാർഡ് വഴി' },
        { en: 'Sending emails', ml: 'ഇമെയിൽ അയച്ച്' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Exchanging rice for fish or pots for spices is called the barter system!',
        ml: 'അരിക്ക് പകരം മീനോ മൺകലങ്ങളോ കൈമാറുന്ന രീതിയാണ് ബാർട്ടർ സമ്പ്രദായം.',
      },
    },
  },
  {
    id: 'historical-fort',
    eraLabel: { en: 'Stop 4 • Heritage Forts', ml: 'സ്റ്റോപ്പ് 4 • കോട്ടകൾ' },
    title: { en: 'Historical Fort', ml: 'ചരിത്ര കോട്ട' },
    story: {
      en: 'Thick red stone walls and watchtowers look out over the blue sea. Kings built strong forts to protect towns and ports!',
      ml: 'കടലിനെയും നാടിനെയും സംരക്ഷിക്കാൻ പണ്ടത്തെ രാജാക്കന്മാർ നിർമ്മിച്ച ഉറപ്പുള്ള ചെങ്കൽ കോട്ടകൾ!',
    },
    fact: {
      en: 'Kerala has famous forts like Bekal Fort (Kasaragod), Palakkad Fort, and St. Angelo Fort (Kannur).',
      ml: 'ബേക്കൽ കോട്ട, പാലക്കാട് കോട്ട, കണ്ണൂർ കോട്ട എന്നിവ കേരളത്തിലെ പ്രശസ്തമായ കോട്ടകളാണ്.',
    },
    illustrationId: 'historical-fort',
    question: {
      prompt: {
        en: 'Why were huge stone forts built in olden times?',
        ml: 'പണ്ടുകാലത്ത് വലിയ കൽക്കോട്ടകൾ നിർമ്മിച്ചിരുന്നത് എന്തിനാണ്?',
      },
      options: [
        { en: 'To protect towns, ports, and people', ml: 'നാടിനെയും തുറമുഖങ്ങളെയും ജനങ്ങളെയും സംരക്ഷിക്കാൻ' },
        { en: 'To launch rockets to Mars', ml: 'ചൊവ്വയിലേക്ക് റോക്കറ്റ് വിടാൻ' },
        { en: 'To park airplanes', ml: 'വിമാനങ്ങൾ നിർത്താൻ' },
        { en: 'To freeze ice cream', ml: 'ഐസ്ക്രീം ഉണ്ടാക്കാൻ' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Forts had strong walls and watchtowers to keep cities and harbors safe!',
        ml: 'ശത്രുക്കളിൽ നിന്ന് നാടിനെയും കടൽത്തീരത്തെയും കാക്കാനാണ് കോട്ടകൾ പണിതത്.',
      },
    },
  },
  {
    id: 'museum',
    eraLabel: { en: 'Stop 5 • Treasure House', ml: 'സ്റ്റോപ്പ് 5 • മ്യൂസിയം' },
    title: { en: 'Heritage Museum', ml: 'മ്യൂസിയം' },
    story: {
      en: 'In bright glass cases rest ancient clay pots, palm-leaf books, bronze lamps, and old coins saved safely for children to see!',
      ml: 'പഴയ കാലത്തെ കലങ്ങളും താളിയോല ഗ്രന്ഥങ്ങളും നിലവിളക്കുകളും നാണയങ്ങളും സൂക്ഷിച്ച മ്യൂസിയം!',
    },
    fact: {
      en: 'A museum collects, protects, and displays historical objects so everyone can learn from the past.',
      ml: 'പഴയകാല വസ്തുക്കൾ കേടുകൂടാതെ സൂക്ഷിച്ച് നമുക്ക് പഠിക്കാൻ ഒരുക്കിയിരിക്കുന്ന സ്ഥലമാണ് മ്യൂസിയം.',
    },
    illustrationId: 'museum',
    question: {
      prompt: {
        en: 'Where are historical objects like old coins and ancient pots safely displayed for learning?',
        ml: 'പഴയ നാണയങ്ങളും മൺകലങ്ങളും ചരിത്രവസ്തുക്കളും സുരക്ഷിതമായി സൂക്ഷിക്കുന്ന സ്ഥലം ഏത്?',
      },
      options: [
        { en: 'Museum', ml: 'മ്യൂസിയം' },
        { en: 'Playground', ml: 'കളിസ്ഥലം' },
        { en: 'Bus Stand', ml: 'ബസ് സ്റ്റാൻഡ്' },
        { en: 'Bakery', ml: 'ബേക്കറി' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Museums preserve precious heritage treasures so future generations can discover history!',
        ml: 'ചരിത്രവസ്തുക്കൾ സംരക്ഷിക്കുകയും പ്രദർശിപ്പിക്കുകയും ചെയ്യുന്ന ഇടമാണ് മ്യൂസിയം.',
      },
    },
  },
];

export interface MuseumArtifact {
  id: string;
  name: BilingualText;
  useDescription: BilingualText;
  illustrationId: string;
  funFact: BilingualText;
}

export const MUSEUM_ARTIFACTS: MuseumArtifact[] = [
  {
    id: 'clay-pot',
    name: { en: 'Clay Pots (Mankalam)', ml: 'മൺകലങ്ങൾ' },
    useDescription: {
      en: 'Used to store grains, cool drinking water, and cook delicious food over wood fires.',
      ml: 'ധാന്യങ്ങൾ സൂക്ഷിക്കാനും വെള്ളം തണുപ്പിക്കാനും ഭക്ഷണം പാകം ചെയ്യാനും ഉപയോഗിച്ചിരുന്നു.',
    },
    illustrationId: 'clay-pot',
    funFact: {
      en: 'Water kept in clay pots stays naturally cool without electricity!',
      ml: 'മൺകുടത്തിൽ വയ്ക്കുന്ന വെള്ളം തനിയെ തണുത്തിരിക്കും!',
    },
  },
  {
    id: 'old-coins',
    name: { en: 'Old Coins', ml: 'പഴയ നാണയങ്ങൾ' },
    useDescription: {
      en: 'Metal money stamped by kings and rulers to buy spices, cloth, and food at markets.',
      ml: 'അങ്ങാടികളിൽ നിന്ന് സാധനങ്ങൾ വാങ്ങാൻ പഴയകാലത്ത് ഉപയോഗിച്ചിരുന്ന ലോഹ നാണയങ്ങൾ.',
    },
    illustrationId: 'old-coins',
    funFact: {
      en: 'Coins often had pictures of animals, ships, or royal symbols!',
      ml: 'പഴയ നാണയങ്ങളിൽ മൃഗങ്ങളുടെയും കപ്പലുകളുടെയും ചിത്രങ്ങൾ ഉണ്ടായിരുന്നു.',
    },
  },
  {
    id: 'traditional-lamp',
    name: { en: 'Traditional Brass Lamp (Nilavilakku)', ml: 'നിലവിളക്ക്' },
    useDescription: {
      en: 'Lit with coconut oil and cotton wicks to brighten homes in the evening before electric bulbs.',
      ml: 'വൈദ്യുതി ഇല്ലാതിരുന്ന കാലത്ത് വെളിച്ചെണ്ണയും തിരിയും ഇട്ട് വീടുകളിൽ വെളിച്ചം പകർന്നിരുന്ന വിളക്ക്.',
    },
    illustrationId: 'traditional-lamp',
    funFact: {
      en: 'Lighting a Nilavilakku is still a welcoming tradition at Kerala festivals and school events!',
      ml: 'ഇന്നും കേരളത്തിലെ ആഘോഷങ്ങളിലും ചടങ്ങുകളിലും നിലവിളക്ക് കൊളുത്താറുണ്ട്.',
    },
  },
  {
    id: 'palm-leaf',
    name: { en: 'Palm-Leaf Manuscripts (Thaliyola)', ml: 'താളിയോല ഗ്രന്ഥങ്ങൾ' },
    useDescription: {
      en: 'Dried palm leaves used like paper where scholars wrote stories, medicine, and poems with a metal stylus.',
      ml: 'പേപ്പർ ഇല്ലാതിരുന്ന കാലത്ത് എഴുത്താണികൊണ്ട് കഥകളും പാട്ടുകളും വിജ്ഞാനവും എഴുതി സൂക്ഷിച്ചിരുന്ന ഓലകൾ.',
    },
    illustrationId: 'palm-leaf',
    funFact: {
      en: 'Special oil kept palm leaves fresh for hundreds of years!',
      ml: 'പ്രത്യേക എണ്ണ പുരട്ടി സൂക്ഷിച്ചതിനാൽ താളിയോലകൾ നൂറ്റാണ്ടുകളോളം കേടാകാതെ ഇരുന്നു.',
    },
  },
  {
    id: 'ancient-tools',
    name: { en: 'Ancient Stone & Iron Tools', ml: 'പ്രാചീന ഉപകരണങ്ങൾ' },
    useDescription: {
      en: 'Early stone axes and iron sickles used to dig soil, harvest crops, and carve wood.',
      ml: 'മണ്ണ് കിളയ്ക്കാനും കൃഷി ചെയ്യാനും മരം വെട്ടാനും ഉപയോഗിച്ചിരുന്ന പഴയ കല്ല്-ഇരുമ്പ് ഉപകരണങ്ങൾ.',
    },
    illustrationId: 'ancient-tools',
    funFact: {
      en: 'Tools made work faster and helped early farmers grow more food!',
      ml: 'ഉപകരണങ്ങൾ കർഷകരുടെ ജോലി എളുപ്പമാക്കി.',
    },
  },
];
