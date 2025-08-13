import React, { useState } from 'react';
import { Home, MessageCircle, Phone, CreditCard, User } from 'lucide-react';
import HomeScreen from './screens/HomeScreen';
import SlotsScreen from './screens/SlotsScreen';
import ScratchCardsScreen from './screens/ScratchCardsScreen';
import DepositScreen from './screens/DepositScreen';
import BrazilianFootballScreen from './screens/BrazilianFootballScreen';
import TeamsAnalysisScreen from './screens/TeamsAnalysisScreen';
import VipStoreScreen from './screens/VipStoreScreen';
import HistoryScreen from './screens/HistoryScreen';
import RankingScreen from './screens/RankingScreen';
import ProfileScreen from './screens/ProfileScreen';
import FeedScreen from './screens/FeedScreen';

export type Screen = 
  | 'home' 
  | 'slots' 
  | 'scratches' 
  | 'deposit' 
  | 'football' 
  | 'teams' 
  | 'vipstore' 
  | 'history' 
  | 'ranking'
  | 'profile'
  | 'feed';

const MainApp = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen onNavigate={setCurrentScreen} />;
      case 'slots':
        return <SlotsScreen onNavigate={setCurrentScreen} />;
      case 'scratches':
        return <ScratchCardsScreen onNavigate={setCurrentScreen} />;
      case 'deposit':
        return <DepositScreen onNavigate={setCurrentScreen} />;
      case 'football':
        return <BrazilianFootballScreen onNavigate={setCurrentScreen} />;
      case 'teams':
        return <TeamsAnalysisScreen onNavigate={setCurrentScreen} />;
      case 'vipstore':
        return <VipStoreScreen onNavigate={setCurrentScreen} />;
      case 'history':
        return <HistoryScreen onNavigate={setCurrentScreen} />;
      case 'ranking':
        return <RankingScreen onNavigate={setCurrentScreen} />;
      case 'profile':
        return <ProfileScreen onNavigate={setCurrentScreen} />;
      case 'feed':
        return <FeedScreen onNavigate={setCurrentScreen} />;
      default:
        return <HomeScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 pb-20">
      {renderScreen()}
      
      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 z-50 safe-area-inset-bottom">
        <div className="flex justify-around items-center py-2 px-2">
          <button
            onClick={() => setCurrentScreen('home')}
            className={`flex flex-col items-center p-2 rounded-lg transition-all ${
              currentScreen === 'home'
                ? 'text-blue-400 bg-blue-900/30'
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            <Home className="h-5 w-5" />
            <span className="text-xs mt-1 hidden sm:block">Início</span>
          </button>
          
          <button
            onClick={() => setCurrentScreen('feed')}
            className={`flex flex-col items-center p-2 rounded-lg transition-all ${
              currentScreen === 'feed'
                ? 'text-blue-400 bg-blue-900/30'
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            <MessageCircle className="h-5 w-5" />
            <span className="text-xs mt-1 hidden sm:block">Feed</span>
          </button>
          
          <button
            onClick={() => window.open('https://chat.whatsapp.com/HoYasf3tYPFC09h103AoXo', '_blank')}
            className="flex flex-col items-center p-2 rounded-lg transition-all text-gray-400 hover:text-green-400 hover:bg-gray-700"
          >
            <Phone className="h-5 w-5" />
            <span className="text-xs mt-1 hidden sm:block">WhatsApp</span>
          </button>
          
          <button
            onClick={() => setCurrentScreen('deposit')}
            className={`flex flex-col items-center p-2 rounded-lg transition-all ${
              currentScreen === 'deposit'
                ? 'text-blue-400 bg-blue-900/30'
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            <CreditCard className="h-5 w-5" />
            <span className="text-xs mt-1 hidden sm:block">Depositar</span>
          </button>
          
          <button
            onClick={() => setCurrentScreen('profile')}
            className={`flex flex-col items-center p-2 rounded-lg transition-all ${
              currentScreen === 'profile'
                ? 'text-blue-400 bg-blue-900/30'
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            <User className="h-5 w-5" />
            <span className="text-xs mt-1 hidden sm:block">Perfil</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default MainApp;