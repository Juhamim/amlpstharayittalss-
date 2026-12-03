import { BilingualText } from '../types';

export type TransportCategory = 'road' | 'rail' | 'water' | 'air';

export interface VehicleItem {
  id: string;
  name: BilingualText;
  category: TransportCategory;
  fact: BilingualText;
  speedLabel: BilingualText;
}

export const TRANSPORT_CATEGORIES: { id: TransportCategory; label: BilingualText; color: string; bg: string }[] = [
  { id: 'road', label: { en: 'Road / Land', ml: 'കരഗതാഗതം (റോഡ്)' }, color: 'from-amber-400 to-orange-500', bg: 'bg-amber-50' },
  { id: 'rail', label: { en: 'Rail', ml: 'റെയിൽ ഗതാഗതം' }, color: 'from-rose-400 to-red-500', bg: 'bg-rose-50' },
  { id: 'water', label: { en: 'Water', ml: 'ജലഗതാഗതം' }, color: 'from-cyan-400 to-blue-600', bg: 'bg-sky-50' },
  { id: 'air', label: { en: 'Air', ml: 'വ്യോമഗതാഗതം' }, color: 'from-indigo-400 to-purple-600', bg: 'bg-indigo-50' },
];

export const VEHICLES: VehicleItem[] = [
  {
    id: 'bicycle',
    name: { en: 'Bicycle', ml: 'സൈക്കിൾ' },
    category: 'road',
    fact: {
      en: 'A bicycle uses pedal power, needs zero fuel, and keeps our air clean and our legs strong!',
      ml: 'ഇന്ധനം വേണ്ടാത്തതും പരിസ്ഥിതിക്ക് ദോഷമില്ലാത്തതുമായ വാഹനമാണ് സൈക്കിൾ.',
    },
    speedLabel: { en: 'Eco-Friendly Pedal', ml: 'ഇന്ധനരഹിതം' },
  },
  {
    id: 'bus',
    name: { en: 'School / City Bus', ml: 'ബസ്' },
    category: 'road',
    fact: {
      en: 'Buses carry many children and families together along roads, reducing traffic!',
      ml: 'നിരവധി ആളുകൾക്ക് ഒരുമിച്ച് റോഡിലൂടെ യാത്ര ചെയ്യാൻ ബസ് സഹായിക്കുന്നു.',
    },
    speedLabel: { en: 'Public Road Travel', ml: 'പൊതുഗതാഗതം' },
  },
  {
    id: 'car',
    name: { en: 'Car', ml: 'കാർ' },
    category: 'road',
    fact: {
      en: 'A four-wheeled family road vehicle with seatbelts to keep every rider safe.',
      ml: 'നാല് ചക്രങ്ങളുള്ള റോഡ് വാഹനമാണ് കാർ. യാത്രയിൽ സീറ്റ് ബെൽറ്റ് ഇടണം!',
    },
    speedLabel: { en: 'Four-Wheeler', ml: 'നാല് ചക്രം' },
  },
  {
    id: 'train',
    name: { en: 'Train', ml: 'തീവണ്ടി (ട്രെയിൻ)' },
    category: 'rail',
    fact: {
      en: 'Trains run on iron railway tracks and carry hundreds of travelers smoothly across India!',
      ml: 'ഇരുമ്പ് പാളങ്ങളിലൂടെ ഓടുന്ന തീവണ്ടി ദീർഘദൂര യാത്രയ്ക്ക് വളരെ നല്ലതാണ്.',
    },
    speedLabel: { en: 'Runs on Tracks', ml: 'പാളത്തിലൂടെ' },
  },
  {
    id: 'boat',
    name: { en: 'Wooden Boat', ml: 'തോണി / ബോട്ട്' },
    category: 'water',
    fact: {
      en: 'Boats glide gently across rivers and Kerala backwaters, connecting island villages.',
      ml: 'കായലുകളിലും പുഴകളിലും ആളുകളെ കടത്താൻ ബോട്ടുകളും തോണികളും ഉപയോഗിക്കുന്നു.',
    },
    speedLabel: { en: 'Rivers & Lakes', ml: 'പുഴയും കായലും' },
  },
  {
    id: 'ship',
    name: { en: 'Cargo & Cruise Ship', ml: 'കപ്പൽ' },
    category: 'water',
    fact: {
      en: 'Huge ships cross vast blue oceans carrying goods between countries and big harbors like Kochi.',
      ml: 'വലിയ സമുദ്രങ്ങളിലൂടെ ചരക്കുകളും യാത്രക്കാരെയും കൊണ്ടുപോകുന്ന വലിയ ജലവാഹനമാണ് കപ്പൽ.',
    },
    speedLabel: { en: 'Ocean Giant', ml: 'സമുദ്ര യാത്ര' },
  },
  {
    id: 'aeroplane',
    name: { en: 'Aeroplane', ml: 'വിമാനം' },
    category: 'air',
    fact: {
      en: 'Aeroplanes are the fastest way to travel far across clouds, mountains, and oceans!',
      ml: 'ഏറ്റവും വേഗത്തിൽ ദൂരദേശങ്ങളിലേക്ക് എത്താൻ സഹായിക്കുന്നത് വിമാനമാണ്.',
    },
    speedLabel: { en: 'Fastest Travel', ml: 'ഏറ്റവും വേഗം' },
  },
  {
    id: 'helicopter',
    name: { en: 'Helicopter', ml: 'ഹെലികോപ്റ്റർ' },
    category: 'air',
    fact: {
      en: 'Helicopters have spinning top blades and can land on small helipads for rescue missions!',
      ml: 'ചെറിയ സ്ഥലത്തും ഇറങ്ങാനും രക്ഷാപ്രവർത്തനങ്ങൾക്കും ഹെലികോപ്റ്റർ ഉപയോഗിക്കുന്നു.',
    },
    speedLabel: { en: 'Vertical Hover', ml: 'നേരെ പറക്കാം' },
  },
];

export interface CommunicationItem {
  id: string;
  name: BilingualText;
  era: BilingualText;
  description: BilingualText;
  order: number;
}

export const COMMUNICATION_ITEMS: CommunicationItem[] = [
  {
    id: 'letter',
    name: { en: 'Letters & Postcards', ml: 'കത്തുകൾ (തപാൽ)' },
    era: { en: 'Classic Personal', ml: 'പഴയതും പ്രിയപ്പെട്ടതും' },
    description: {
      en: 'We write warm notes on paper, put a postage stamp, drop them in a red postbox, and the postman delivers them!',
      ml: 'കടലാസിൽ എഴുതി സ്റ്റാമ്പ് ഒട്ടിച്ച് തപാൽ പെട്ടിയിൽ ഇട്ടാൽ പോസ്റ്റ്മാൻ കത്ത് എത്തിച്ചുതരും.',
    },
    order: 1,
  },
  {
    id: 'newspaper',
    name: { en: 'Newspaper', ml: 'പത്രം (ദിനപത്രം)' },
    era: { en: 'Print Mass Media', ml: 'അച്ചടി മാധ്യമം' },
    description: {
      en: 'Delivered every morning so families can read news, sports, and science stories together!',
      ml: 'ലോകവാർത്തകളും കായിക-ശാസ്ത്ര വിവരങ്ങളും എന്നും രാവിലെ പത്രത്തിലൂടെ അറിയാം.',
    },
    order: 2,
  },
  {
    id: 'telephone',
    name: { en: 'Landline Telephone', ml: 'ലാൻഡ്‌ലൈൻ ടെലിഫോൺ' },
    era: { en: 'Voice Over Wire', ml: 'ശബ്ദ സംഭാഷണം' },
    description: {
      en: 'Invented to let people talk live with family and friends far away over wires!',
      ml: 'ദൂരെയുള്ളവരുമായി നേരിട്ട് സംസാരിക്കാൻ സഹായിച്ച ആദ്യകാല ടെലിഫോൺ.',
    },
    order: 3,
  },
  {
    id: 'radio',
    name: { en: 'Radio', ml: 'റേഡിയോ' },
    era: { en: 'Audio Broadcast', ml: 'ശ്രാവ്യ മാധ്യമം' },
    description: {
      en: 'Plays music, weather alerts for fishermen, and radio stories through invisible waves!',
      ml: 'പാട്ടുകളും വാർത്തകളും കാലാവസ്ഥാ മുന്നറിയിപ്പുകളും ശബ്ദത്തിലൂടെ കേൾക്കാം.',
    },
    order: 4,
  },
  {
    id: 'television',
    name: { en: 'Television', ml: 'ടെലിവിഷൻ' },
    era: { en: 'Audio + Video', ml: 'ദൃശ്യ-ശ്രാവ്യ മാധ്യമം' },
    description: {
      en: 'Shows both moving pictures and sound—cartoons, nature shows, and live news!',
      ml: 'ശബ്ദത്തോടൊപ്പം ദൃശ്യങ്ങളും കാണാൻ ടെലിവിഷൻ സഹായിക്കുന്നു.',
    },
    order: 5,
  },
  {
    id: 'mobile',
    name: { en: 'Mobile Phone', ml: 'മൊബൈൽ ഫോൺ' },
    era: { en: 'Wireless Calling', ml: 'കൈയിലൊതുങ്ങുന്ന ഫോൺ' },
    description: {
      en: 'A pocket wireless phone for calling, sending messages, and video-chatting with grandparents!',
      ml: 'എവിടെനിന്നും വിളിക്കാനും സന്ദേശങ്ങൾ അയക്കാനും വീഡിയോ കോൾ ചെയ്യാനും സാധിക്കുന്നു.',
    },
    order: 6,
  },
  {
    id: 'internet',
    name: { en: 'The Internet', ml: 'ഇന്റർനെറ്റ്' },
    era: { en: 'Global Digital Network', ml: 'ആഗോള ശൃംഖല' },
    description: {
      en: 'Connects computers and tablets worldwide in a split second for learning, maps, and messages!',
      ml: 'നിമിഷനേരം കൊണ്ട് ലോകമെമ്പാടുമുള്ള വിവരങ്ങൾ അറിയാനും പഠിക്കാനും ഇന്റർനെറ്റ് സഹായിക്കുന്നു.',
    },
    order: 7,
  },
];
