import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AnimatedSkyBackground } from './components/AnimatedSkyBackground';
import { TopNavBar } from './components/TopNavBar';
import { Dashboard } from './modules/Dashboard';
import { MapAdventure } from './modules/MapAdventure';
import { IndiaExplorer } from './modules/IndiaExplorer';
import { KeralaExplorer } from './modules/KeralaExplorer';
import { HistoryHeritage } from './modules/HistoryHeritage';
import { CommunityHelpers } from './modules/CommunityHelpers';
import { NatureEnvironment } from './modules/NatureEnvironment';
import { TransportCommunication } from './modules/TransportCommunication';
import { FestivalsCulture } from './modules/FestivalsCulture';
import { QuizArena } from './modules/QuizArena';
import { MiniGamesHub } from './modules/MiniGamesHub';
import { AchievementsView } from './modules/AchievementsView';
import { PhotoBooth } from './modules/PhotoBooth';

const ScreenRouter: React.FC = () => {
  const { route } = useApp();

  switch (route) {
    case 'map-adventure':
      return <MapAdventure />;
    case 'incredible-india':
      return <IndiaExplorer />;
    case 'kerala-explorer':
      return <KeralaExplorer />;
    case 'history-heritage':
      return <HistoryHeritage />;
    case 'community-helpers':
      return <CommunityHelpers />;
    case 'nature-environment':
      return <NatureEnvironment />;
    case 'transport-communication':
      return <TransportCommunication />;
    case 'festivals-culture':
      return <FestivalsCulture />;
    case 'quiz-arena':
      return <QuizArena />;
    case 'mini-games':
      return <MiniGamesHub />;
    case 'achievements':
      return <AchievementsView />;
    case 'photo-booth':
      return <PhotoBooth />;
    case 'dashboard':
    default:
      return <Dashboard />;
  }
};

export function App() {
  return (
    <AppProvider>
      <div className="relative min-h-screen flex flex-col">
        <AnimatedSkyBackground />
        <TopNavBar />
        <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-3 sm:px-5 pt-4">
          <ScreenRouter />
        </main>
      </div>
    </AppProvider>
  );
}

export default App;
