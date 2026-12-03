import { KeralaDistrict, BilingualText } from '../types';

export const KERALA_DISTRICTS: KeralaDistrict[] = [
  {
    id: 'kasaragod',
    order: 14,
    name: { en: 'Kasaragod', ml: 'കാസർഗോഡ്' },
    capitalTown: { en: 'Kasaragod', ml: 'കാസർഗോഡ്' },
    region: 'north',
    coastal: true,
    illustrationId: 'bekal-fort',
    landmarkName: { en: 'Bekal Fort', ml: 'ബേക്കൽ കോട്ട' },
    facts: [
      {
        en: 'Kasaragod is the northernmost district of Kerala and is called the "Land of Gods, Forts, and Rivers".',
        ml: 'കേരളത്തിന്റെ ഏറ്റവും വടക്കേ അറ്റത്തുള്ള ജില്ലയാണ് കാസർഗോഡ്.',
      },
      {
        en: 'Famous Bekal Fort stands beside the blue Arabian Sea and looks like a giant keyhole from the sky!',
        ml: 'അറബിക്കടലിനോട് ചേർന്ന് നിൽക്കുന്ന പ്രശസ്തമായ ബേക്കൽ കോട്ട ഇവിടെയാണ്.',
      },
    ],
    quickQuestion: {
      question: {
        en: 'Which famous fort overlooking the Arabian Sea is in Kasaragod?',
        ml: 'കാസർഗോഡ് ജില്ലയിൽ അറബിക്കടലിനോട് ചേർന്ന് സ്ഥിതി ചെയ്യുന്ന കോട്ട ഏത്?',
      },
      options: [
        { en: 'Bekal Fort', ml: 'ബേക്കൽ കോട്ട' },
        { en: 'Red Fort', ml: 'ചെങ്കോട്ട' },
        { en: 'Mysore Palace', ml: 'മൈസൂർ കൊട്ടാരം' },
        { en: 'Charminar', ml: 'ചാർമിനാർ' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Bekal Fort is the largest fort in Kerala, built right next to the Arabian Sea in Kasaragod!',
        ml: 'കേരളത്തിലെ ഏറ്റവും വലിയ കോട്ടയായ ബേക്കൽ കോട്ട കാസർഗോഡ് ജില്ലയിലാണ്.',
      },
    },
    svgPath: 'M 118 22 L 154 20 L 170 46 L 164 66 L 132 76 L 112 52 Z',
    labelX: 138,
    labelY: 48,
    color: '#fb923c',
  },
  {
    id: 'kannur',
    order: 13,
    name: { en: 'Kannur', ml: 'കണ്ണൂർ' },
    capitalTown: { en: 'Kannur', ml: 'കണ്ണൂർ' },
    region: 'north',
    coastal: true,
    illustrationId: 'theyyam-fort',
    landmarkName: { en: 'St. Angelo Fort & Theyyam', ml: 'സെന്റ് ആഞ്ചലോ കോട്ടയും തെയ്യവും' },
    facts: [
      {
        en: 'Kannur is famous for colorful Theyyam folk art and handloom cotton weaving!',
        ml: 'വർണ്ണാഭമായ തെയ്യം കലയ്ക്കും കൈത്തറി വസ്ത്രങ്ങൾക്കും കണ്ണൂർ പ്രശസ്തമാണ്.',
      },
      {
        en: 'Muzhappilangad Drive-in Beach in Kannur is Asia’s longest drive-in beach!',
        ml: 'വാഹനങ്ങൾ ഓടിക്കാൻ കഴിയുന്ന മുഴപ്പിലങ്ങാട് ബീച്ച് കണ്ണൂരിലാണ്.',
      },
    ],
    quickQuestion: {
      question: {
        en: 'Which colorful traditional art form is Kannur especially famous for?',
        ml: 'കണ്ണൂർ ജില്ല ഏത് വർണ്ണാഭമായ നാടൻ കലാരൂപത്തിനാണ് പ്രശസ്തം?',
      },
      options: [
        { en: 'Theyyam', ml: 'തെയ്യം' },
        { en: 'Bihu', ml: 'ബിഹു' },
        { en: 'Garba', ml: 'ഗർബ' },
        { en: 'Kuchipudi', ml: 'കുച്ചിപ്പുടി' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Theyyam is a vibrant traditional ritual art form of North Kerala, especially Kannur and Kasaragod!',
        ml: 'വടക്കൻ കേരളത്തിലെ പ്രശസ്തമായ അനുഷ്ഠാന കലാരൂപമാണ് തെയ്യം.',
      },
    },
    svgPath: 'M 132 76 L 164 66 L 188 86 L 182 114 L 150 112 L 136 96 Z',
    labelX: 160,
    labelY: 94,
    color: '#f472b6',
  },
  {
    id: 'wayanad',
    order: 12,
    name: { en: 'Wayanad', ml: 'വയനാട്' },
    capitalTown: { en: 'Kalpetta', ml: 'കൽപ്പറ്റ' },
    region: 'north',
    coastal: false,
    illustrationId: 'wayanad-forest',
    landmarkName: { en: 'Wayanad Forests & Edakkal Caves', ml: 'വയനാടൻ കാടുകളും എടക്കൽ ഗുഹയും' },
    facts: [
      {
        en: 'Wayanad sits high in the Western Ghats and is rich in lush green forests, waterfalls, and friendly wildlife!',
        ml: 'പശ്ചിമഘട്ട മലനിരകളിൽ സ്ഥിതി ചെയ്യുന്ന വയനാട് പച്ചപ്പും കാടുകളും വെള്ളച്ചാട്ടങ്ങളും നിറഞ്ഞതാണ്.',
      },
      {
        en: 'Ancient Stone Age rock carvings can be seen inside the famous Edakkal Caves in Wayanad.',
        ml: 'പ്രാചീന ശിലാലിഖിതങ്ങളുള്ള എടക്കൽ ഗുഹകൾ വയനാട്ടിലാണ്.',
      },
    ],
    quickQuestion: {
      question: {
        en: 'Where are the famous ancient Edakkal Caves located?',
        ml: 'പ്രശസ്തമായ എടക്കൽ ഗുഹകൾ ഏത് ജില്ലയിലാണ്?',
      },
      options: [
        { en: 'Wayanad', ml: 'വയനാട്' },
        { en: 'Alappuzha', ml: 'ആലപ്പുഴ' },
        { en: 'Kollam', ml: 'കൊല്ലം' },
        { en: 'Ernakulam', ml: 'എറണാകുളം' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Edakkal Caves are on Ambukuthi Hills in Wayanad, famous for ancient carvings!',
        ml: 'വയനാട്ടിലെ അമ്പുകുത്തി മലയിലാണ് എടക്കൽ ഗുഹകൾ സ്ഥിതി ചെയ്യുന്നത്.',
      },
    },
    svgPath: 'M 188 86 L 228 84 L 244 114 L 226 138 L 194 128 L 182 114 Z',
    labelX: 214,
    labelY: 112,
    color: '#4ade80',
  },
  {
    id: 'kozhikode',
    order: 11,
    name: { en: 'Kozhikode', ml: 'കോഴിക്കോട്' },
    capitalTown: { en: 'Kozhikode', ml: 'കോഴിക്കോട്' },
    region: 'north',
    coastal: true,
    illustrationId: 'kozhikode-beach',
    landmarkName: { en: 'Kozhikode Beach & Sweet Halwa', ml: 'കോഴിക്കോട് ബീച്ചും ഹൽവയും' },
    facts: [
      {
        en: 'Kozhikode was a famous historic spice port known as the "City of Spices"!',
        ml: 'സുഗന്ധവ്യഞ്ജനങ്ങളുടെ നഗരം എന്നറിയപ്പെട്ടിരുന്ന പുരാതന തുറമുഖമാണ് കോഴിക്കോട്.',
      },
      {
        en: 'Kids love watching sunsets at Kozhikode Beach and tasting delicious Kozhikode Halwa!',
        ml: 'മനോഹരമായ കോഴിക്കോട് ബീച്ചും രുചികരമായ കോഴിക്കോടൻ ഹൽവയും വളരെ പ്രശസ്തമാണ്.',
      },
    ],
    quickQuestion: {
      question: {
        en: 'Which Kerala district is lovingly called the "City of Spices" and famous for Halwa?',
        ml: 'സുഗന്ധവ്യഞ്ജനങ്ങൾക്കും രുചികരമായ ഹൽവയ്ക്കും പ്രശസ്തമായ ജില്ല ഏത്?',
      },
      options: [
        { en: 'Kozhikode', ml: 'കോഴിക്കോട്' },
        { en: 'Idukki', ml: 'ഇടുക്കി' },
        { en: 'Pathanamthitta', ml: 'പത്തനംതിട്ട' },
        { en: 'Kottayam', ml: 'കോട്ടയം' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Kozhikode has been famous around the world for spices like black pepper and tasty halwa!',
        ml: 'കുരുമുളക് പോലുള്ള സുഗന്ധവ്യഞ്ജനങ്ങൾക്കും ഹൽവയ്ക്കും കോഴിക്കോട് ലോകപ്രശസ്തമാണ്.',
      },
    },
    svgPath: 'M 150 112 L 182 114 L 194 128 L 186 154 L 154 152 L 146 132 Z',
    labelX: 169,
    labelY: 135,
    color: '#38bdf8',
  },
  {
    id: 'malappuram',
    order: 10,
    name: { en: 'Malappuram', ml: 'മലപ്പുറം' },
    capitalTown: { en: 'Malappuram', ml: 'മലപ്പുറം' },
    region: 'north',
    coastal: true,
    illustrationId: 'malappuram-nilambur',
    landmarkName: { en: 'Nilambur Teak & Kadalundi', ml: 'നിലമ്പൂർ തേക്കും കടലുണ്ടിയും' },
    facts: [
      {
        en: 'Malappuram is home to Nilambur, famous for tall teak forests and the world’s first Teak Museum!',
        ml: 'ലോകത്തിലെ ആദ്യത്തെ തേക്ക് മ്യൂസിയം സ്ഥിതി ചെയ്യുന്ന നിലമ്പൂർ മലപ്പുറം ജില്ലയിലാണ്.',
      },
      {
        en: 'The Kadalundi Bird Sanctuary welcomes migratory birds from faraway lands every winter.',
        ml: 'കടലുണ്ടി പക്ഷിസങ്കേതത്തിൽ നിരവധി ദേശാടനപ്പക്ഷികൾ എത്താറുണ്ട്.',
      },
    ],
    quickQuestion: {
      question: {
        en: 'Where is the famous Nilambur Teak Museum located?',
        ml: 'പ്രശസ്തമായ നിലമ്പൂർ തേക്ക് മ്യൂസിയം ഏത് ജില്ലയിലാണ്?',
      },
      options: [
        { en: 'Malappuram', ml: 'മലപ്പുറം' },
        { en: 'Kasaragod', ml: 'കാസർഗോഡ്' },
        { en: 'Thiruvananthapuram', ml: 'തിരുവനന്തപുരം' },
        { en: 'Kottayam', ml: 'കോട്ടയം' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Nilambur in Malappuram has lush teak forests and the famous Teak Museum!',
        ml: 'മലപ്പുറം ജില്ലയിലെ നിലമ്പൂരിലാണ് തേക്ക് മ്യൂസിയം സ്ഥിതി ചെയ്യുന്നത്.',
      },
    },
    svgPath: 'M 154 152 L 186 154 L 226 138 L 222 174 L 190 186 L 160 178 Z',
    labelX: 192,
    labelY: 165,
    color: '#a78bfa',
  },
  {
    id: 'palakkad',
    order: 9,
    name: { en: 'Palakkad', ml: 'പാലക്കാട്' },
    capitalTown: { en: 'Palakkad', ml: 'പാലക്കാട്' },
    region: 'central',
    coastal: false,
    illustrationId: 'palakkad-fort',
    landmarkName: { en: 'Palakkad Fort & Paddy Fields', ml: 'പാലക്കാട് കോട്ടയും നെൽവയലുകളും' },
    facts: [
      {
        en: 'Palakkad is known as the "Granary of Kerala" because of its vast golden-green paddy fields!',
        ml: 'വിശാലമായ നെൽവയലുകൾ ഉള്ളതിനാൽ "കേരളത്തിന്റെ നെല്ലറ" എന്നാണ് പാലക്കാട് അറിയപ്പെടുന്നത്.',
      },
      {
        en: 'It has the famous Palakkad Gap in the Western Ghats and the Silent Valley rainforest.',
        ml: 'സൈലന്റ് വാലി ദേശീയോദ്യാനവും പാലക്കാട് ചുരവും കോട്ടയും ഇവിടെയാണ്.',
      },
    ],
    quickQuestion: {
      question: {
        en: 'Which district is called the "Granary of Kerala" (Rice Bowl)?',
        ml: 'കേരളത്തിന്റെ നെല്ലറ എന്നറിയപ്പെടുന്ന ജില്ല ഏത്?',
      },
      options: [
        { en: 'Palakkad', ml: 'പാലക്കാട്' },
        { en: 'Kannur', ml: 'കണ്ണൂർ' },
        { en: 'Alappuzha', ml: 'ആലപ്പുഴ' },
        { en: 'Idukki', ml: 'ഇടുക്കി' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Palakkad grows abundant paddy rice across huge green fields, earning the title Granary of Kerala!',
        ml: 'സമൃദ്ധമായി നെല്ല് വിളയുന്ന പാലക്കാടിനെയാണ് കേരളത്തിന്റെ നെല്ലറ എന്ന് വിളിക്കുന്നത്.',
      },
    },
    svgPath: 'M 222 174 L 270 166 L 284 206 L 258 232 L 214 220 L 204 190 Z',
    labelX: 245,
    labelY: 202,
    color: '#facc15',
  },
  {
    id: 'thrissur',
    order: 8,
    name: { en: 'Thrissur', ml: 'തൃശ്ശൂർ' },
    capitalTown: { en: 'Thrissur', ml: 'തൃശ്ശൂർ' },
    region: 'central',
    coastal: true,
    illustrationId: 'thrissur-pooram',
    landmarkName: { en: 'Thrissur Pooram', ml: 'തൃശ്ശൂർ പൂരം' },
    facts: [
      {
        en: 'Thrissur is the "Cultural Capital of Kerala", famous for the grand Thrissur Pooram festival!',
        ml: 'കേരളത്തിന്റെ സാംസ്കാരിക തലസ്ഥാനം എന്നറിയപ്പെടുന്ന തൃശ്ശൂർ പൂരത്തിന് പ്രശസ്തമാണ്.',
      },
      {
        en: 'Colorful silk umbrellas (Kudamattam), cheerful chenda drums, and Athirappilly Waterfalls are in Thrissur.',
        ml: 'കുടമാറ്റവും ചെണ്ടമേളവും അതിരപ്പിള്ളി വെള്ളച്ചാട്ടവും തൃശ്ശൂരിലാണ്.',
      },
    ],
    quickQuestion: {
      question: {
        en: 'Which district is known as the "Cultural Capital of Kerala"?',
        ml: 'കേരളത്തിന്റെ സാംസ്കാരിക തലസ്ഥാനം എന്നറിയപ്പെടുന്ന ജില്ല ഏത്?',
      },
      options: [
        { en: 'Thrissur', ml: 'തൃശ്ശൂർ' },
        { en: 'Kollam', ml: 'കൊല്ലം' },
        { en: 'Kasaragod', ml: 'കാസർഗോഡ്' },
        { en: 'Wayanad', ml: 'വയനാട്' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Thrissur hosts Thrissur Pooram and the Kerala Kalamandalam center for classical arts!',
        ml: 'കേരള കലാമണ്ഡലവും തൃശ്ശൂർ പൂരവും തൃശ്ശൂരിന്റെ സാംസ്കാരിക പ്രൗഢി വിളിച്ചോതുന്നു.',
      },
    },
    svgPath: 'M 160 178 L 190 186 L 204 190 L 214 220 L 202 238 L 166 228 Z',
    labelX: 187,
    labelY: 210,
    color: '#f43f5e',
  },
  {
    id: 'ernakulam',
    order: 7,
    name: { en: 'Ernakulam', ml: 'എറണാകുളം' },
    capitalTown: { en: 'Kakkanad (Kochi)', ml: 'കാക്കനാട് (കൊച്ചി)' },
    region: 'central',
    coastal: true,
    illustrationId: 'kochi-metro',
    landmarkName: { en: 'Kochi Harbour & Chinese Fishing Nets', ml: 'കൊച്ചി തുറമുഖവും ചീനവലകളും' },
    facts: [
      {
        en: 'Ernakulam includes Kochi, called the "Queen of the Arabian Sea" with its busy port and Water Metro!',
        ml: '"അറബിക്കടലിന്റെ റാണി" എന്നറിയപ്പെടുന്ന കൊച്ചി എറണാകുളം ജില്ലയിലാണ്.',
      },
      {
        en: 'Kerala’s first Metro rail and India’s first Water Metro run in Kochi, alongside historic Fort Kochi!',
        ml: 'കൊച്ചി മെട്രോയും വാട്ടർ മെട്രോയും ചരിത്രപ്രസിദ്ധമായ ചീനവലകളും ഇവിടെയാണ്.',
      },
    ],
    quickQuestion: {
      question: {
        en: 'Which city in Ernakulam is called the "Queen of the Arabian Sea"?',
        ml: 'എറണാകുളം ജില്ലയിലെ ഏത് നഗരമാണ് "അറബിക്കടലിന്റെ റാണി" എന്നറിയപ്പെടുന്നത്?',
      },
      options: [
        { en: 'Kochi', ml: 'കൊച്ചി' },
        { en: 'Munnar', ml: 'മൂന്നാർ' },
        { en: 'Palakkad', ml: 'പാലക്കാട്' },
        { en: 'Varkala', ml: 'വർക്കല' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Kochi in Ernakulam is famous across the world as the Queen of the Arabian Sea!',
        ml: 'കൊച്ചിയെ ആണ് അറബിക്കടലിന്റെ റാണി എന്ന് വിളിക്കുന്നത്.',
      },
    },
    svgPath: 'M 166 228 L 202 238 L 218 256 L 206 276 L 174 268 Z',
    labelX: 192,
    labelY: 254,
    color: '#06b6d4',
  },
  {
    id: 'idukki',
    order: 6,
    name: { en: 'Idukki', ml: 'ഇടുക്കി' },
    capitalTown: { en: 'Painavu', ml: 'പൈനാവ്' },
    region: 'central',
    coastal: false,
    illustrationId: 'munnar-tea',
    landmarkName: { en: 'Munnar Tea Hills & Idukki Dam', ml: 'മൂന്നാർ തേയിലത്തോട്ടവും ഇടുക്കി ഡാമും' },
    facts: [
      {
        en: 'Idukki is famous for misty green Munnar tea gardens, spices, and the giant Idukki Arch Dam!',
        ml: 'മൂന്നാറിലെ തേയിലത്തോട്ടങ്ങൾക്കും ഇടുക്കി ആർച്ച് ഡാമിനും സുഗന്ധവ്യഞ്ജനങ്ങൾക്കും ഇടുക്കി പ്രശസ്തമാണ്.',
      },
      {
        en: 'Rare Nilgiri Tahr (Varayadu) live in Eravikulam National Park in Idukki, where Anamudi is South India’s highest peak!',
        ml: 'ദക്ഷിണേന്ത്യയിലെ ഏറ്റവും ഉയരം കൂടിയ ആനമുടി കൊടുമുടിയും വരയാടുകളുള്ള ഇരവികുളം ഉദ്യാനവും ഇവിടെയാണ്.',
      },
    ],
    quickQuestion: {
      question: {
        en: 'Which hill station in Idukki is famous for misty green tea gardens and Nilgiri Tahr?',
        ml: 'ഇടുക്കി ജില്ലയിലെ തേയിലത്തോട്ടങ്ങൾക്ക് പ്രശസ്തമായ വിനോദസഞ്ചാര കേന്ദ്രം ഏത്?',
      },
      options: [
        { en: 'Munnar', ml: 'മൂന്നാർ' },
        { en: 'Kovalam', ml: 'കോവളം' },
        { en: 'Bekal', ml: 'ബേക്കൽ' },
        { en: 'Alappuzha', ml: 'ആലപ്പുഴ' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Munnar in Idukki is a cool hill station covered in emerald tea plantations!',
        ml: 'ഇടുക്കി ജില്ലയിലെ മൂന്നാർ തേയിലത്തോട്ടങ്ങൾക്ക് ലോകപ്രശസ്തമാണ്.',
      },
    },
    svgPath: 'M 214 220 L 258 232 L 266 286 L 236 306 L 214 282 L 206 276 L 218 256 Z',
    labelX: 238,
    labelY: 264,
    color: '#10b981',
  },
  {
    id: 'kottayam',
    order: 5,
    name: { en: 'Kottayam', ml: 'കോട്ടയം' },
    capitalTown: { en: 'Kottayam', ml: 'കോട്ടയം' },
    region: 'central',
    coastal: false,
    illustrationId: 'kottayam-books',
    landmarkName: { en: 'Land of Letters, Latex & Lakes', ml: 'അക്ഷരനഗരിയും കുമരകവും' },
    facts: [
      {
        en: 'Kottayam is proudly called "Akshara Nagari" (City of Letters) because it led Kerala in books and literacy!',
        ml: 'അക്ഷരനഗരി എന്നറിയപ്പെടുന്ന കോട്ടയം പുസ്തകങ്ങൾക്കും പത്രങ്ങൾക്കും വായനശാലകൾക്കും പ്രശസ്തമാണ്.',
      },
      {
        en: 'Kumarakom Bird Sanctuary on Vembanad Lake and vast rubber plantations are in Kottayam.',
        ml: 'വേമ്പനാട് കായലിനോട് ചേർന്ന കുമരകം പക്ഷിസങ്കേതം കോട്ടയത്താണ്.',
      },
    ],
    quickQuestion: {
      question: {
        en: 'Which Kerala district is nicknamed "Akshara Nagari" (City of Letters)?',
        ml: '"അക്ഷരനഗരി" എന്നറിയപ്പെടുന്ന കേരളത്തിലെ ജില്ല ഏത്?',
      },
      options: [
        { en: 'Kottayam', ml: 'കോട്ടയം' },
        { en: 'Wayanad', ml: 'വയനാട്' },
        { en: 'Malappuram', ml: 'മലപ്പുറം' },
        { en: 'Kasaragod', ml: 'കാസർഗോഡ്' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Kottayam is known as Akshara Nagari for its printing presses, newspapers, and 100% literacy pioneer spirit!',
        ml: 'അച്ചടിയുടെയും സാക്ഷരതയുടെയും കേന്ദ്രമായതിനാൽ കോട്ടയത്തെ അക്ഷരനഗരി എന്ന് വിളിക്കുന്നു.',
      },
    },
    svgPath: 'M 174 268 L 206 276 L 214 282 L 218 308 L 190 310 L 182 292 Z',
    labelX: 198,
    labelY: 294,
    color: '#818cf8',
  },
  {
    id: 'alappuzha',
    order: 4,
    name: { en: 'Alappuzha', ml: 'ആലപ്പുഴ' },
    capitalTown: { en: 'Alappuzha', ml: 'ആലപ്പുഴ' },
    region: 'south',
    coastal: true,
    illustrationId: 'alappuzha-houseboat',
    landmarkName: { en: 'Alappuzha Houseboats & Backwaters', ml: 'ആലപ്പുഴ കായലും കെട്ടുവള്ളങ്ങളും' },
    facts: [
      {
        en: 'Alappuzha is called the "Venice of the East" because of its sparkling canals, lagoons, and wooden houseboats!',
        ml: 'കായലുകളും തോടുകളും കെട്ടുവള്ളങ്ങളും ഉള്ളതിനാൽ ആലപ്പുഴയെ "കിഴക്കിന്റെ വെനീസ്" എന്ന് വിളിക്കുന്നു.',
      },
      {
        en: 'Every Onam season, the famous Nehru Trophy Snake Boat Race happens on Punnamada Lake here!',
        ml: 'പ്രശസ്തമായ നെഹ്‌റു ട്രോഫി വള്ളംകളി ആലപ്പുഴയിലെ പുന്നമടക്കായലിലാണ് നടക്കുന്നത്.',
      },
    ],
    quickQuestion: {
      question: {
        en: 'Which district is famous for wooden Kettuvallam houseboats and called the "Venice of the East"?',
        ml: 'കെട്ടുവള്ളങ്ങൾക്കും വള്ളംകളിക്കും പ്രശസ്തമായ "കിഴക്കിന്റെ വെനീസ്" ഏത്?',
      },
      options: [
        { en: 'Alappuzha', ml: 'ആലപ്പുഴ' },
        { en: 'Palakkad', ml: 'പാലക്കാട്' },
        { en: 'Wayanad', ml: 'വയനാട്' },
        { en: 'Idukki', ml: 'ഇടുക്കി' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Alappuzha has gorgeous backwaters, beaches, and traditional wooden houseboats!',
        ml: 'ആലപ്പുഴയുടെ കായൽ ഭംഗിയും കെട്ടുവള്ളങ്ങളുമാണ് അതിന് കിഴക്കിന്റെ വെനീസ് എന്ന പേര് നേടിക്കൊടുത്തത്.',
      },
    },
    svgPath: 'M 164 268 L 174 268 L 182 292 L 190 310 L 184 328 L 166 322 L 160 296 Z',
    labelX: 174,
    labelY: 300,
    color: '#2dd4bf',
  },
  {
    id: 'pathanamthitta',
    order: 3,
    name: { en: 'Pathanamthitta', ml: 'പത്തനംതിട്ട' },
    capitalTown: { en: 'Pathanamthitta', ml: 'പത്തനംതിട്ട' },
    region: 'south',
    coastal: false,
    illustrationId: 'pathanamthitta-river',
    landmarkName: { en: 'Gavi Forests & Aranmula', ml: 'ഗവി കാടുകളും ആറന്മുളയും' },
    facts: [
      {
        en: 'Pathanamthitta is blessed with lush hills, eco-friendly Gavi forests, and the holy Pamba River.',
        ml: 'പമ്പാനദിയും ഗവി വനപ്രദേശങ്ങളും പച്ചപ്പും നിറഞ്ഞ ജില്ലയാണ് പത്തനംതിട്ട.',
      },
      {
        en: 'Artisans in Aranmula make the unique traditional metal mirror called Aranmula Kannadi!',
        ml: 'ലോകപ്രശസ്തമായ ആറന്മുള കണ്ണാടിയും ആറന്മുള വള്ളംകളിയും പത്തനംതിട്ടയിലാണ്.',
      },
    ],
    quickQuestion: {
      question: {
        en: 'Which special traditional metal mirror is crafted in Aranmula, Pathanamthitta?',
        ml: 'പത്തനംതിട്ടയിലെ ആറന്മുളയിൽ നിർമ്മിക്കുന്ന പ്രശസ്തമായ ലോഹക്കണ്ണാടി ഏത്?',
      },
      options: [
        { en: 'Aranmula Kannadi', ml: 'ആറന്മുള കണ്ണാടി' },
        { en: 'Glass Kaleidoscope', ml: 'കാലിഡോസ്കോപ്പ്' },
        { en: 'Silver Crown', ml: 'വെള്ളിക്കിരീടം' },
        { en: 'Bronze Bell', ml: 'വെങ്കലമണി' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Aranmula Kannadi is a handmade metal-alloy mirror that reflects from the front surface!',
        ml: 'പ്രത്യേക ലോഹക്കൂട്ടിൽ കൈകൊണ്ട് നിർമ്മിക്കുന്ന അപൂർവ്വ കണ്ണാടിയാണ് ആറന്മുള കണ്ണാടി.',
      },
    },
    svgPath: 'M 190 310 L 218 308 L 236 306 L 246 334 L 216 346 L 184 328 Z',
    labelX: 215,
    labelY: 326,
    color: '#34d399',
  },
  {
    id: 'kollam',
    order: 2,
    name: { en: 'Kollam', ml: 'കൊല്ലം' },
    capitalTown: { en: 'Kollam', ml: 'കൊല്ലം' },
    region: 'south',
    coastal: true,
    illustrationId: 'kollam-ashtamudi',
    landmarkName: { en: 'Ashtamudi Lake & Jatayu Park', ml: 'അഷ്ടമുടിക്കായലും ജഡായുപാറയും' },
    facts: [
      {
        en: 'Kollam is famous for the scenic Ashtamudi Lake (with 8 arms!) and cashew processing.',
        ml: 'അഷ്ടമുടിക്കായലിനും കശുവണ്ടി വ്യവസായത്തിനും പ്രശസ്തമായ ജില്ലയാണ് കൊല്ലം.',
      },
      {
        en: 'Thenmala Eco-tourism and the giant bird sculpture at Jatayu Earth’s Center are in Kollam!',
        ml: 'തെന്മല ഇക്കോ ടൂറിസവും ചടയമംഗലത്തെ ജഡായുപാറയും കൊല്ലം ജില്ലയിലാണ്.',
      },
    ],
    quickQuestion: {
      question: {
        en: 'Which famous lake shaped like 8 branches is located in Kollam?',
        ml: 'കൊല്ലം ജില്ലയിൽ സ്ഥിതി ചെയ്യുന്ന പ്രശസ്തമായ കായൽ ഏത്?',
      },
      options: [
        { en: 'Ashtamudi Lake', ml: 'അഷ്ടമുടിക്കായൽ' },
        { en: 'Chilika Lake', ml: 'ചിൽക്ക തടാകം' },
        { en: 'Dal Lake', ml: 'ദാൽ തടാകം' },
        { en: 'Wular Lake', ml: 'വൂളാർ തടാകം' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Ashtamudi means "Eight Cones/Branches" and is the gateway to Kerala’s southern backwaters!',
        ml: 'എട്ട് ശാഖകളുള്ളതിനാലാണ് കൊല്ലത്തെ കായലിന് അഷ്ടമുടിക്കായൽ എന്ന് പേര് വന്നത്.',
      },
    },
    svgPath: 'M 166 322 L 184 328 L 216 346 L 236 356 L 220 378 L 180 364 Z',
    labelX: 198,
    labelY: 355,
    color: '#fb7185',
  },
  {
    id: 'thiruvananthapuram',
    order: 1,
    name: { en: 'Thiruvananthapuram', ml: 'തിരുവനന്തപുരം' },
    capitalTown: { en: 'Thiruvananthapuram', ml: 'തിരുവനന്തപുരം' },
    region: 'south',
    coastal: true,
    illustrationId: 'kovalam-beach',
    landmarkName: { en: 'State Capital & Kovalam Beach', ml: 'കേരള തലസ്ഥാനവും കോവളം ബീച്ചും' },
    facts: [
      {
        en: 'Thiruvananthapuram is the Capital City of Kerala! It lies at the southernmost tip of our state.',
        ml: 'കേരളത്തിന്റെ തലസ്ഥാന നഗരമാണ് തിരുവനന്തപുരം. ഇത് സംസ്ഥാനത്തിന്റെ തെക്കേ അറ്റത്താണ്.',
      },
      {
        en: 'Kovalam Beach with its red-and-white lighthouse, Napier Museum, and the Zoo are favorite spots for children!',
        ml: 'കോവളം ബീച്ചും വിളക്കുമാടവും നേപ്പിയർ മ്യൂസിയവും മൃഗശാലയും ഇവിടെയുണ്ട്.',
      },
    ],
    quickQuestion: {
      question: {
        en: 'Which city is the Capital of Kerala?',
        ml: 'കേരളത്തിന്റെ തലസ്ഥാനം ഏത് നഗരമാണ്?',
      },
      options: [
        { en: 'Thiruvananthapuram', ml: 'തിരുവനന്തപുരം' },
        { en: 'Kochi', ml: 'കൊച്ചി' },
        { en: 'Kozhikode', ml: 'കോഴിക്കോട്' },
        { en: 'Thrissur', ml: 'തൃശ്ശൂർ' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Thiruvananthapuram is the capital of Kerala and home to Kovalam Beach and the Secretariat!',
        ml: 'കേരളത്തിന്റെ തലസ്ഥാന നഗരം തിരുവനന്തപുരമാണ്.',
      },
    },
    svgPath: 'M 180 364 L 220 378 L 236 408 L 216 426 L 194 404 Z',
    labelX: 210,
    labelY: 396,
    color: '#f59e0b',
  },
];

export interface KeralaLandmarkCard {
  id: string;
  title: BilingualText;
  district: BilingualText;
  description: BilingualText;
  illustrationId: string;
}

export const KERALA_LANDMARKS: KeralaLandmarkCard[] = [
  {
    id: 'alappuzha-houseboat',
    title: { en: 'Houseboats of Alappuzha', ml: 'ആലപ്പുഴയിലെ കെട്ടുവള്ളങ്ങൾ' },
    district: { en: 'Alappuzha', ml: 'ആലപ്പുഴ' },
    description: {
      en: 'Traditional wooden kettuvallams gliding peacefully over coconut-lined backwaters.',
      ml: 'തെങ്ങിൻതോപ്പുകൾക്കിടയിലൂടെ കായലിൽ ഒഴുകുന്ന മനോഹരമായ കെട്ടുവള്ളങ്ങൾ.',
    },
    illustrationId: 'alappuzha-houseboat',
  },
  {
    id: 'munnar-tea',
    title: { en: 'Tea Gardens of Munnar', ml: 'മൂന്നാറിലെ തേയിലത്തോട്ടങ്ങൾ' },
    district: { en: 'Idukki', ml: 'ഇടുക്കി' },
    description: {
      en: 'Misty emerald hills in the Western Ghats where Nilgiri Tahr roam freely.',
      ml: 'മഞ്ഞുമൂടിയ കുന്നുകളിലെ പച്ചപ്പ് നിറഞ്ഞ തേയിലത്തോട്ടങ്ങളും വരയാടുകളും.',
    },
    illustrationId: 'munnar-tea',
  },
  {
    id: 'kozhikode-beach',
    title: { en: 'Beaches of Kozhikode', ml: 'കോഴിക്കോട് കടൽത്തീരം' },
    district: { en: 'Kozhikode', ml: 'കോഴിക്കോട്' },
    description: {
      en: 'Golden Arabian Sea sunsets, cool sea breeze, and historic spice coast charm.',
      ml: 'അറബിക്കടലിലെ മനോഹര സൂര്യാസ്തമയവും തണുത്ത കടൽക്കാറ്റും.',
    },
    illustrationId: 'kozhikode-beach',
  },
  {
    id: 'thrissur-pooram',
    title: { en: 'Thrissur Pooram', ml: 'തൃശ്ശൂർ പൂരം' },
    district: { en: 'Thrissur', ml: 'തൃശ്ശൂർ' },
    description: {
      en: 'Festival of colorful Kudamattam parasols, vibrant music, and traditional drums.',
      ml: 'വർണ്ണക്കുടകൾ മാറുന്ന കുടമാറ്റവും ചെണ്ടമേളവും നിറഞ്ഞ മഹോത്സവം.',
    },
    illustrationId: 'thrissur-pooram',
  },
  {
    id: 'wayanad-forest',
    title: { en: 'Wayanad Forests', ml: 'വയനാടൻ കാടുകൾ' },
    district: { en: 'Wayanad', ml: 'വയനാട്' },
    description: {
      en: 'Cool rainforests with friendly elephants, spotted deer, hornbills & waterfalls.',
      ml: 'ആനകളും മാനുകളും വേഴാമ്പലുകളും വെള്ളച്ചാട്ടങ്ങളും നിറഞ്ഞ ഹരിതവനങ്ങൾ.',
    },
    illustrationId: 'wayanad-forest',
  },
  {
    id: 'bekal-fort',
    title: { en: 'Bekal Fort', ml: 'ബേക്കൽ കോട്ട' },
    district: { en: 'Kasaragod', ml: 'കാസർഗോഡ്' },
    description: {
      en: 'Historic red laterite keyhole fort standing proudly beside gentle sea waves.',
      ml: 'അറബിക്കടലിനെ അഭിമുഖീകരിച്ച് നിൽക്കുന്ന ചരിത്രപ്രസിദ്ധമായ ചെങ്കൽ കോട്ട.',
    },
    illustrationId: 'bekal-fort',
  },
  {
    id: 'kovalam-beach',
    title: { en: 'Kovalam Beach', ml: 'കോവളം ബീച്ച്' },
    district: { en: 'Thiruvananthapuram', ml: 'തിരുവനന്തപുരം' },
    description: {
      en: 'Crescent bay beach with an iconic red-and-white striped lighthouse!',
      ml: 'ചുവപ്പും വെള്ളയും നിറമുള്ള ലൈറ്റ് ഹൗസ് ഉള്ള സുന്ദരമായ കടൽത്തീരം.',
    },
    illustrationId: 'kovalam-beach',
  },
];

export const KERALA_GEO_LAYERS = [
  {
    id: 'capital',
    label: { en: 'Capital City', ml: 'തലസ്ഥാനം' },
    detail: {
      en: 'Thiruvananthapuram is Kerala’s capital city at the southern tip.',
      ml: 'തിരുവനന്തപുരമാണ് കേരളത്തിന്റെ തലസ്ഥാനം.',
    },
  },
  {
    id: 'sea',
    label: { en: 'Arabian Sea (West)', ml: 'അറബിക്കടൽ (പടിഞ്ഞാറ്)' },
    detail: {
      en: 'The Arabian Sea borders Kerala all along its western coast!',
      ml: 'കേരളത്തിന്റെ പടിഞ്ഞാറ് ഭാഗത്ത് അറബിക്കടലാണ്.',
    },
  },
  {
    id: 'ghats',
    label: { en: 'Western Ghats (East)', ml: 'പശ്ചിമഘട്ടം (കിഴക്ക്)' },
    detail: {
      en: 'The green Western Ghats mountain wall protects Kerala on the east.',
      ml: 'കിഴക്ക് ഭാഗത്ത് പച്ചപ്പ് നിറഞ്ഞ പശ്ചിമഘട്ട മലനിരകളാണ്.',
    },
  },
  {
    id: 'rivers',
    label: { en: '44 Rivers (Periyar, Bharathapuzha, Pamba)', ml: '44 നദികൾ (പെരിയാർ, ഭാരതപ്പുഴ, പമ്പ)' },
    detail: {
      en: 'Kerala has 44 rivers! Periyar is the longest and Bharathapuzha is the second longest.',
      ml: 'കേരളത്തിൽ 44 നദികളുണ്ട്! പെരിയാറാണ് ഏറ്റവും നീളം കൂടിയ നദി.',
    },
  },
  {
    id: 'backwaters',
    label: { en: 'Backwaters & Lakes', ml: 'കായലുകളും തടാകങ്ങളും' },
    detail: {
      en: 'Vembanad Lake is the largest lake in Kerala; Ashtamudi & Sasthamkotta are also famous!',
      ml: 'വേമ്പനാട് കായലാണ് കേരളത്തിലെ ഏറ്റവും വലിയ കായൽ.',
    },
  },
];
