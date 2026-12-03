import React, { useState } from 'react';
import { Gamepad2, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BilingualText } from '../types';
import { ChinnuMascot } from '../components/ChinnuMascot';
import { soundEngine } from '../utils/audioEngine';
import {
  DistrictFinderGame,
  HelperMatchGame,
  MapPuzzleGame,
  MonumentDetectiveGame,
} from '../games/GamesPartOne';
import {
  AnimalHabitatGame,
  FestivalDetectiveGame,
  NatureTreasureHuntGame,
  TransportSortingGame,
} from '../games/GamesPartTwo';

type MiniGameId =
  | 'map-puzzle'
  | 'district-finder'
  | 'monument-detective'
  | 'helper-match'
  | 'transport-sorting'
  | 'animal-habitat'
  | 'festival-detective'
  | 'nature-treasure';

interface GameCardMeta {
  id: MiniGameId;
  icon: string;
  title: BilingualText;
  description: BilingualText;
  gradient: string;
}

const GAMES: GameCardMeta[] = [
  {
    id: 'map-puzzle',
    icon: '🧩',
    title: { en: '1. Map Puzzle', ml: '1. ഭൂപട പസിൽ' },
    description: { en: 'Assemble Kerala & India map regions!', ml: 'കേരളത്തിന്റെയും ഇന്ത്യയുടെയും ഭൂപടം കൂട്ടിച്ചേർക്കാം!' },
    gradient: 'from-sky-400 to-blue-500',
  },
  {
    id: 'district-finder',
    icon: '📍',
    title: { en: '2. District Finder', ml: '2. ജില്ലാ കണ്ടെത്തൽ' },
    description: { en: 'Locate hidden Kerala districts on the map!', ml: 'ഭൂപടത്തിൽ കേരളത്തിലെ ജില്ലകൾ കണ്ടെത്താം!' },
    gradient: 'from-emerald-400 to-green-600',
  },
  {
    id: 'monument-detective',
    icon: '🕌',
    title: { en: '3. Monument Detective', ml: '3. സ്മാരക ഡിറ്റക്ടീവ്' },
    description: { en: 'Identify famous Indian monuments from clues!', ml: 'സൂചനകളിൽ നിന്ന് ഇന്ത്യയിലെ സ്മാരകങ്ങൾ തിരിച്ചറിയാം!' },
    gradient: 'from-orange-400 to-amber-500',
  },
  {
    id: 'helper-match',
    icon: '🧰',
    title: { en: '4. Community Helper Match', ml: '4. സഹായിയും ഉപകരണവും' },
    description: { en: 'Pair helpers with their tools!', ml: 'സഹായികളെ അവരുടെ ഉപകരണങ്ങളുമായി ചേർക്കാം!' },
    gradient: 'from-rose-400 to-pink-500',
  },
  {
    id: 'transport-sorting',
    icon: '🚂',
    title: { en: '5. Transport Sorting', ml: '5. വാഹന വേർതിരിക്കൽ' },
    description: { en: 'Sort vehicles into Road, Rail, Water & Air!', ml: 'വാഹനങ്ങളെ കര, റെയിൽ, ജലം, വായു എന്നിങ്ങനെ മാറ്റാം!' },
    gradient: 'from-cyan-400 to-teal-500',
  },
  {
    id: 'animal-habitat',
    icon: '🐾',
    title: { en: '6. Animal Habitat Match', ml: '6. മൃഗങ്ങളുടെ വാസസ്ഥലം' },
    description: { en: 'Match animals to forests, oceans, deserts & rivers!', ml: 'മൃഗങ്ങളെ കാട്, കടൽ, മരുഭൂമി, പുഴ എന്നിവയുമായി ചേർക്കാം!' },
    gradient: 'from-lime-400 to-emerald-600',
  },
  {
    id: 'festival-detective',
    icon: '🎉',
    title: { en: '7. Festival Detective', ml: '7. ഉത്സവ ഡിറ്റക്ടീവ്' },
    description: { en: 'Spot Indian & Kerala festivals from scenes!', ml: 'ഉത്സവ ചിത്രങ്ങളിൽ നിന്ന് ആഘോഷം കണ്ടെത്താം!' },
    gradient: 'from-purple-400 to-fuchsia-600',
  },
  {
    id: 'nature-treasure',
    icon: '🔎',
    title: { en: '8. Nature Treasure Hunt', ml: '8. പ്രകൃതി നിധി വേട്ട' },
    description: { en: 'Spot hidden natural wonders in the scene!', ml: 'പ്രകൃതി ചിത്രത്തിലെ ഒളിഞ്ഞിരിക്കുന്ന കാര്യങ്ങൾ കണ്ടെത്താം!' },
    gradient: 'from-yellow-400 to-orange-500',
  },
];

export const MiniGamesHub: React.FC = () => {
  const { lang, progress } = useApp();
  const [activeGame, setActiveGame] = useState<MiniGameId | null>(null);

  const activeMeta = GAMES.find((g) => g.id === activeGame);

  return (
    <div className="space-y-6 pb-10">
      <div className="clay-card bg-gradient-to-r from-fuchsia-500 to-rose-500 text-white p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <Gamepad2 className="w-8 h-8" />
            <span>{lang === 'en' ? 'Mini Games Arcade (8 Games)' : 'മിനി ഗെയിംസ് (8 കളികൾ)'}</span>
          </h1>
          <p className={`text-pink-50 font-semibold mt-1 ${lang === 'ml' ? 'font-ml' : ''}`}>
            {lang === 'en'
              ? 'Touch-friendly puzzles, sorting adventures & detective games — earn stars in every game!'
              : 'എല്ലാ ഗെയിമുകളും കളിച്ച് നക്ഷത്രങ്ങളും ബാഡ്ജുകളും നേടൂ!'}
          </p>
        </div>

        <div className="clay-card bg-white/95 text-pink-950 px-4 py-2 text-center">
          <div className="text-[11px] font-black uppercase">
            {lang === 'en' ? 'Games Won' : 'വിജയിച്ച കളികൾ'}
          </div>
          <div className="font-display text-2xl font-extrabold text-fuchsia-600">
            {progress.miniGamesWon.length} / 8
          </div>
        </div>
      </div>

      {!activeGame ? (
        <>
          <ChinnuMascot
            mood="celebrate"
            message={{
              en: 'Pick any of our 8 Mini Games below! Every game works with both drag-and-drop AND simple tapping!',
              ml: 'താഴെയുള്ള 8 കളികളിൽ ഇഷ്ടമുള്ളത് തിരഞ്ഞെടുക്കൂ! വലിച്ചിടുകയോ തൊടുകയോ ചെയ്ത് കളിക്കാം!',
            }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GAMES.map((game) => {
              const won = progress.miniGamesWon.includes(game.id);
              return (
                <button
                  key={game.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setActiveGame(game.id);
                  }}
                  className="clay-card bg-white p-5 text-left flex flex-col justify-between gap-4 cursor-pointer group"
                >
                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <span className="w-14 h-14 rounded-2xl bg-sky-50 border-2 border-sky-100 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                        {game.icon}
                      </span>
                      {won && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{lang === 'en' ? 'Won!' : 'വിജയിച്ചു!'}</span>
                        </span>
                      )}
                    </div>
                    <h2 className="font-display text-lg font-extrabold text-slate-800">{game.title[lang]}</h2>
                    <p className={`text-xs font-semibold text-slate-600 mt-1 ${lang === 'ml' ? 'font-ml' : ''}`}>
                      {game.description[lang]}
                    </p>
                  </div>
                  <div className={`clay-btn bg-gradient-to-r ${game.gradient} text-white px-4 py-2 text-center text-xs font-extrabold`}>
                    {lang === 'en' ? 'Play Now ▶' : 'കളിക്കാം ▶'}
                  </div>
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <div className="clay-card bg-white p-5 sm:p-6 space-y-5 animate-pop-in">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="text-3xl">{activeMeta?.icon}</span>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-800">
                {activeMeta?.title[lang]}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setActiveGame(null);
              }}
              className="clay-btn bg-sky-100 text-sky-900 px-4 py-2 text-xs sm:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === 'en' ? 'All 8 Games' : 'എല്ലാ കളികളും'}</span>
            </button>
          </div>

          {activeGame === 'map-puzzle' && <MapPuzzleGame />}
          {activeGame === 'district-finder' && <DistrictFinderGame />}
          {activeGame === 'monument-detective' && <MonumentDetectiveGame />}
          {activeGame === 'helper-match' && <HelperMatchGame />}
          {activeGame === 'transport-sorting' && <TransportSortingGame />}
          {activeGame === 'animal-habitat' && <AnimalHabitatGame />}
          {activeGame === 'festival-detective' && <FestivalDetectiveGame />}
          {activeGame === 'nature-treasure' && <NatureTreasureHuntGame />}
        </div>
      )}
    </div>
  );
};
