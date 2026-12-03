import { BilingualText } from '../types';

export interface CommunityHelperItem {
  id: string;
  name: BilingualText;
  toolName: BilingualText;
  workplace: BilingualText;
  fact: BilingualText;
  color: string;
}

export const COMMUNITY_HELPERS: CommunityHelperItem[] = [
  {
    id: 'doctor',
    name: { en: 'Doctor', ml: 'ഡോക്ടർ' },
    toolName: { en: 'Stethoscope', ml: 'സ്റ്റെതസ്കോപ്പ്' },
    workplace: { en: 'Hospital / Clinic', ml: 'ആശുപത്രി' },
    fact: {
      en: 'Doctors check our heartbeat and help us get healthy when we feel sick!',
      ml: 'നമുക്ക് അസുഖം വരുമ്പോൾ പരിശോധിച്ച് മരുന്ന് നൽകി സുഖപ്പെടുത്തുന്നത് ഡോക്ടറാണ്.',
    },
    color: 'from-sky-400 to-blue-500',
  },
  {
    id: 'nurse',
    name: { en: 'Nurse', ml: 'നഴ്സ്' },
    toolName: { en: 'First-Aid & Thermometer', ml: 'ഫസ്റ്റ് എയ്ഡ് & തെർമോമീറ്റർ' },
    workplace: { en: 'Hospital Ward', ml: 'ആശുപത്രി വാർഡ്' },
    fact: {
      en: 'Kind nurses care for patients, check temperature, and bandage small cuts.',
      ml: 'രോഗികളെ സ്നേഹത്തോടെ പരിചരിക്കുകയും പനി നോക്കുകയും മുറിവുകൾ കെട്ടുകയും ചെയ്യുന്നു.',
    },
    color: 'from-pink-400 to-rose-500',
  },
  {
    id: 'teacher',
    name: { en: 'Teacher', ml: 'അധ്യാപകൻ / അധ്യാപിക' },
    toolName: { en: 'Blackboard & Chalk', ml: 'ബ്ലാക്ക്ബോർഡും ചോക്കും' },
    workplace: { en: 'School Classroom', ml: 'സ്കൂൾ ക്ലാസ് മുറി' },
    fact: {
      en: 'Teachers help us read, write, count, and become curious lifelong explorers!',
      ml: 'വായിക്കാനും എഴുതാനും നല്ല ശീലങ്ങൾ വളർത്താനും നമ്മളെ സഹായിക്കുന്നത് അധ്യാപകരാണ്.',
    },
    color: 'from-amber-400 to-orange-500',
  },
  {
    id: 'farmer',
    name: { en: 'Farmer', ml: 'കർഷകൻ' },
    toolName: { en: 'Plough & Seeds', ml: 'കലപ്പയും വിത്തുകളും' },
    workplace: { en: 'Paddy Field & Farm', ml: 'നെൽവയലും കൃഷിയിടവും' },
    fact: {
      en: 'Farmers work hard in rain and sun to grow rice, vegetables, and fruits for all of us!',
      ml: 'നമുക്ക് കഴിക്കാൻ നെല്ലും പച്ചക്കറികളും പഴങ്ങളും കൃഷി ചെയ്തുണ്ടാക്കുന്നത് കർഷകരാണ്.',
    },
    color: 'from-emerald-400 to-green-600',
  },
  {
    id: 'police',
    name: { en: 'Police Officer', ml: 'പോലീസ് ഉദ്യോഗസ്ഥൻ' },
    toolName: { en: 'Whistle & Patrol Badge', ml: 'വിസിലും ബാഡ്ജും' },
    workplace: { en: 'Police Station & Roads', ml: 'പോലീസ് സ്റ്റേഷൻ' },
    fact: {
      en: 'Police officers keep our neighborhood safe and guide traffic smoothly at busy crossings.',
      ml: 'നമ്മുടെ നാട്ടിൽ സമാധാനവും സുരക്ഷയും കാത്തുസൂക്ഷിക്കുന്നതും ഗതാഗതം നിയന്ത്രിക്കുന്നതും പോലീസാണ്.',
    },
    color: 'from-indigo-400 to-blue-700',
  },
  {
    id: 'firefighter',
    name: { en: 'Firefighter', ml: 'അഗ്നിരക്ഷാസേനാംഗം' },
    toolName: { en: 'Fire Engine & Hose', ml: 'ഫയർ എഞ്ചിനും വാട്ടർ ഹോസും' },
    workplace: { en: 'Fire Station', ml: 'ഫയർ സ്റ്റേഷൻ' },
    fact: {
      en: 'Brave firefighters rush in red fire engines to put out fires and rescue people and animals!',
      ml: 'തീ അണയ്ക്കാനും അപകടങ്ങളിൽ പെട്ടവരെ രക്ഷിക്കാനും ഫയർ എഞ്ചിനുമായി ഇവർ എത്തുന്നു.',
    },
    color: 'from-red-400 to-rose-600',
  },
  {
    id: 'fisherman',
    name: { en: 'Fisherman', ml: 'മത്സ്യത്തൊഴിലാളി' },
    toolName: { en: 'Fishing Net & Boat', ml: 'വലയും വള്ളവും' },
    workplace: { en: 'Sea & Backwaters', ml: 'കടലും കായലും' },
    fact: {
      en: 'In coastal Kerala, fishermen row boats early in the morning to catch fresh fish!',
      ml: 'കടലിലും കായലിലും വല വീശി മീൻ പിടിക്കുന്നവരാണ് മത്സ്യത്തൊഴിലാളികൾ.',
    },
    color: 'from-cyan-400 to-teal-600',
  },
  {
    id: 'carpenter',
    name: { en: 'Carpenter', ml: 'ആശാരി' },
    toolName: { en: 'Hammer & Saw', ml: 'ചുറ്റികയും ഈർച്ചവാളും' },
    workplace: { en: 'Wood Workshop', ml: 'മരപ്പണിശാല' },
    fact: {
      en: 'Carpenters shape wood into school benches, doors, tables, chairs, and wooden boats.',
      ml: 'തടികൊണ്ട് മേശയും കസേരയും വാതിലുകളും സ്കൂൾ ബെഞ്ചുകളും നിർമ്മിക്കുന്നത് ആശാരിയാണ്.',
    },
    color: 'from-yellow-500 to-amber-700',
  },
  {
    id: 'tailor',
    name: { en: 'Tailor', ml: 'തയ്യൽക്കാരൻ / തയ്യൽക്കാരി' },
    toolName: { en: 'Sewing Machine & Tape', ml: 'തയ്യൽ മെഷീനും ടേപ്പും' },
    workplace: { en: 'Tailoring Shop', ml: 'തയ്യൽക്കട' },
    fact: {
      en: 'Tailors measure fabric carefully and stitch neat school uniforms and festive clothes!',
      ml: 'അളവെടുത്ത് നമ്മുടെ സ്കൂൾ യൂണിഫോമും പുത്തൻ ഉടുപ്പുകളും തയ്ച്ചു തരുന്നത് തയ്യൽക്കാരാണ്.',
    },
    color: 'from-purple-400 to-fuchsia-600',
  },
  {
    id: 'postman',
    name: { en: 'Postman', ml: 'പോസ്റ്റ്മാൻ' },
    toolName: { en: 'Letters & Mail Bag', ml: 'കത്തുകളും തപാൽ സഞ്ചിയും' },
    workplace: { en: 'Post Office', ml: 'പോസ്റ്റ് ഓഫീസ്' },
    fact: {
      en: 'Postmen bring letters, postcards, birthday greetings, and parcels right to our doorstep.',
      ml: 'കത്തുകളും ആശംസാ കാർഡുകളും പാഴ്സലുകളും നമ്മുടെ വീടുകളിൽ എത്തിക്കുന്നത് പോസ്റ്റ്മാനാണ്.',
    },
    color: 'from-orange-400 to-red-500',
  },
  {
    id: 'driver',
    name: { en: 'Driver', ml: 'ഡ്രൈവർ' },
    toolName: { en: 'Steering Wheel & Bus', ml: 'സ്റ്റിയറിംഗ് വീലും ബസ്സും' },
    workplace: { en: 'Roads & Highways', ml: 'റോഡുകൾ' },
    fact: {
      en: 'Careful drivers follow traffic rules and take children safely to school every morning!',
      ml: 'ഗതാഗത നിയമങ്ങൾ പാലിച്ച് നമ്മളെ സുരക്ഷിതമായി സ്കൂളിലും നാട്ടിലും എത്തിക്കുന്നത് ഡ്രൈവറാണ്.',
    },
    color: 'from-teal-400 to-emerald-600',
  },
  {
    id: 'shopkeeper',
    name: { en: 'Shopkeeper', ml: 'കടക്കാരൻ' },
    toolName: { en: 'Weighing Scale & Store', ml: 'ത്രാസ്സും കടയും' },
    workplace: { en: 'Neighborhood Shop', ml: 'കട / മാർക്കറ്റ്' },
    fact: {
      en: 'Shopkeepers weigh items fairly and sell books, pencils, snacks, and groceries to families.',
      ml: 'നമുക്ക് ആവശ്യമായ പുസ്തകങ്ങളും പലവ്യഞ്ജനങ്ങളും പഴങ്ങളും തൂക്കി നൽകുന്നത് കടക്കാരാണ്.',
    },
    color: 'from-lime-400 to-green-500',
  },
];
