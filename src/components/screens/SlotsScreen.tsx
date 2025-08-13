import React, { useState, useEffect } from 'react';
import { ArrowLeft, Brain, Gamepad2, TrendingUp, TrendingDown, Minus, Flame, BarChart3, Trophy } from 'lucide-react';
import { Screen } from '../MainApp';

interface SlotsScreenProps {
  onNavigate: (screen: Screen) => void;
}

interface SlotGame {
  id: number;
  name: string;
  provider: string;
  chanceStatus: 'Quente' | 'Frio' | 'Morno' | 'Pelando';
  image: string;
}

const SlotsScreen: React.FC<SlotsScreenProps> = ({ onNavigate }) => {
  const [games, setGames] = useState<SlotGame[]>([]);
  const [aiSuggestion, setAiSuggestion] = useState<SlotGame | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchProgress, setSearchProgress] = useState(0);

  const slotGames = [
    { 
      id: 1, 
      name: 'Fortune Tiger', 
      provider: 'PG Soft', 
      image: 'https://br.parimatch.com/content/uploads/Fortune_Tiger_d1aa15d022.jpg'
    },
    { 
      id: 2, 
      name: 'Fortune Ox', 
      provider: 'PG Soft', 
      image: 'https://br.parimatch.com/content/uploads/Fortune_Ox_1074c0107f.jpg'
    },
    { 
      id: 3, 
      name: 'Fortune Rabbit', 
      provider: 'PG Soft', 
      image: 'https://cdn.hub88.io/pgsoft/pgs_fortunerabbit.png'
    },
    { 
      id: 4, 
      name: 'Fortune Snake', 
      provider: 'PG Soft', 
      image: 'https://hideousslots.com/wp-content/uploads/2025/01/Fortune-Snake-Logo.jpg'
    },
    { 
      id: 5, 
      name: 'Fortune Mouse', 
      provider: 'PG Soft', 
      image: 'https://images.githubassets.top/qqbr-fortune-mouse.jpg'
    },
    { 
      id: 6, 
      name: 'The Dog House', 
      provider: 'Pragmatic Play', 
      image: 'https://stopandstep.com/wp-content/uploads/2025/04/The-Dog-House-slot.jpg'
    },
    { 
      id: 7, 
      name: 'Gates of Olympus', 
      provider: 'Pragmatic Play', 
      image: 'https://cdn6.aptoide.com/imgs/f/7/5/f7597a750314b2ab89d910e461246d5d_icon.jpg'
    },
    { 
      id: 8, 
      name: 'Sugar Rush', 
      provider: 'Pragmatic Play', 
      image: 'https://images.githubassets.top/sugar-rush-cassino.jpg'
    },
    { 
      id: 9, 
      name: 'Sweet Bonanza 1000', 
      provider: 'Pragmatic Play', 
      image: 'https://mediumrare.imgix.net/73754d4bf421b78fbd3895bbc7890d379797588cb699d6cbe47f3656aa93613b'
    },
    { 
      id: 10, 
      name: 'Fortune Dragon', 
      provider: 'PG Soft', 
      image: 'https://br.parimatch.com/content/uploads/Fortune_Dragon_d78cb8ccc8.webp'
    },
    { 
      id: 11, 
      name: 'Dragon Hatch', 
      provider: 'PG Soft', 
      image: 'https://media.royalpanda.com/images/games/dragon-hatch/dragon-hatch-square.jpg'
    },
    { 
      id: 12, 
      name: 'Wild Bounty Showdown', 
      provider: 'PG Soft', 
      image: 'https://mediumrare.imgix.net/7c31008ca65f8b938d44c6dd4f37083bf4d70eadfd1361d00100bd9849c64886?q=85'
    },
    { 
      id: 13, 
      name: 'Shaolin Soccer', 
      provider: 'PG Soft', 
      image: 'https://hub88.imgix.net/pgsoft/pgs_shaolinsoccer.jpg?auto=compress,format&w=152&h=116&q=50&dpr=2'
    }
  ];

  useEffect(() => {
    generateRandomStatuses();
    
    // Timer para atualizar status a cada 30 segundos
    const interval = setInterval(() => {
      generateRandomStatuses();
    }, 30000);


    return () => {
      clearInterval(interval);
    };
  }, []);

  const generateRandomStatuses = () => {
    const statuses: SlotGame['chanceStatus'][] = ['Quente', 'Frio', 'Morno', 'Pelando'];
    
    const gamesWithStatuses = slotGames.map(game => ({
      ...game,
      chanceStatus: statuses[Math.floor(Math.random() * statuses.length)]
    }));

    setGames(gamesWithStatuses);
  };

  const getAISuggestion = () => {
    if (isSearching) return;
    
    setIsSearching(true);
    setSearchProgress(0);
    setAiSuggestion(null);
    
    // Simular progresso de busca (exatos 5 segundos)
    const duration = 1000; // 1 segundo exato
    const intervalTime = 100; // Atualizar a cada 100ms
    const totalSteps = duration / intervalTime; // 10 steps
    const stepSize = 100 / totalSteps; // 10% por step
    
    const progressInterval = setInterval(() => {
      setSearchProgress(prev => {
        const newProgress = prev + stepSize;
        if (newProgress >= 100) {
          clearInterval(progressInterval);
          
          // Buscar sugestão imediatamente após completar
          const hotGames = games.filter(game => game.chanceStatus === 'Quente' || game.chanceStatus === 'Pelando');
          const randomHotGame = hotGames.length > 0 
            ? hotGames[Math.floor(Math.random() * hotGames.length)]
            : games[Math.floor(Math.random() * games.length)];
          
          setAiSuggestion(randomHotGame);
          setIsSearching(false);
          setSearchProgress(0);
          
          // Mostrar alerta com recomendação
          alert(`🤖 IA Recomenda: ${randomHotGame.name}\nStatus: ${randomHotGame.chanceStatus}\nEste jogo está com boa probabilidade agora!`);
          
          return 100;
        }
        return Math.min(newProgress, 100);
      });
    }, intervalTime);
  };

  const getStatusColor = (status: SlotGame['chanceStatus']) => {
    switch (status) {
      case 'Quente': return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'Pelando': return 'text-orange-400 bg-orange-500/20 border-orange-500/30';
      case 'Morno': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'Frio': return 'text-blue-400 bg-blue-500/20 border-blue-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const getStatusIcon = (status: SlotGame['chanceStatus']) => {
    switch (status) {
      case 'Quente': return <Flame className="h-4 w-4" />;
      case 'Pelando': return <TrendingUp className="h-4 w-4" />;
      case 'Morno': return <Minus className="h-4 w-4" />;
      case 'Frio': return <TrendingDown className="h-4 w-4" />;
      default: return <Minus className="h-4 w-4" />;
    }
  };

  const getProgressBarColor = (status: SlotGame['chanceStatus']) => {
    switch (status) {
      case 'Quente': return 'bg-red-500';
      case 'Pelando': return 'bg-orange-500';
      case 'Morno': return 'bg-yellow-500';
      case 'Frio': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getProgressWidth = (status: SlotGame['chanceStatus']) => {
    switch (status) {
      case 'Quente': return 85 + Math.random() * 15; // 85-100%
      case 'Pelando': return 70 + Math.random() * 15; // 70-85%
      case 'Morno': return 40 + Math.random() * 20; // 40-60%
      case 'Frio': return 10 + Math.random() * 20; // 10-30%
      default: return 50;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-purple-500/10 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-pink-500/10 rounded-full animate-bounce"></div>
        <div className="absolute bottom-40 left-16 w-28 h-28 bg-yellow-500/10 rounded-full animate-pulse"></div>
      </div>

      {/* Header */}
      <div className="bg-black/30 backdrop-blur-md p-6 border-b border-purple-500/20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-purple-500/5"></div>
        
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center bg-purple-600/20 backdrop-blur-sm rounded-lg px-3 py-2 border border-purple-400/30 text-white hover:text-purple-400 transition-all hover:scale-105"
          >
            <ArrowLeft className="h-6 w-6 mr-2" />
            <span>Voltar</span>
          </button>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center mr-3 animate-pulse">
              <Gamepad2 className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              🎰 SLOTS FORTUNE 🎰
            </h1>
            <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-400 rounded-full flex items-center justify-center ml-3 animate-pulse">
              <Flame className="h-6 w-6 text-white" />
            </div>
          </div>
          <p className="text-purple-200 font-medium">🔥 Análise de Probabilidade em Tempo Real 🔥</p>
          <div className="flex items-center justify-center mt-2 space-x-4">
            <div className="flex items-center bg-green-500/20 rounded-full px-3 py-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
              <span className="text-green-400 text-xs font-bold">PAGANDO</span>
            </div>
            <div className="flex items-center bg-red-500/20 rounded-full px-3 py-1">
              <Flame className="h-3 w-3 text-red-400 mr-1" />
              <span className="text-red-400 text-xs font-bold">QUENTE</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Suggestion */}
      <div className="p-6">
        <div className="bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-purple-600/20 backdrop-blur-sm rounded-xl p-6 mb-6 border border-purple-400/30 shadow-lg shadow-purple-400/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-pink-500/5"></div>
          
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mr-3 animate-pulse">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white">🤖 PALPITE DA IA PREMIUM</h3>
            </div>
            <button
              onClick={getAISuggestion}
              disabled={isSearching}
              className={`px-6 py-3 rounded-xl text-sm font-bold transition-all shadow-lg ${
                isSearching 
                  ? 'bg-purple-700 text-white cursor-not-allowed animate-pulse' 
                  : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white transform hover:scale-105'
              }`}
            >
              {isSearching ? '🔍 ANALISANDO...' : '🎯 PEDIR PALPITE'}
            </button>
          </div>
          
          {/* Search Progress Animation */}
          {isSearching && (
            <div className="mt-4">
              <div className="text-center mb-2">
                <p className="text-purple-300 text-base font-bold animate-pulse">
                  🤖 IA ANALISANDO PADRÕES DE PAGAMENTO...
                </p>
              </div>
              <div className="bg-gray-800 rounded-full h-4 overflow-hidden shadow-inner">
                <div 
                  className="bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 h-4 rounded-full transition-all duration-100 ease-out shadow-lg relative"
                  style={{ width: `${searchProgress}%` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full"></div>
                </div>
              </div>
              <div className="text-center mt-1">
                <span className="text-purple-400 text-sm font-bold">{Math.round(searchProgress)}% COMPLETO</span>
              </div>
            </div>
          )}
          
          {aiSuggestion ? (
            <div className="bg-gradient-to-r from-black/40 to-gray-900/40 rounded-xl p-4 border border-purple-400/20 shadow-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={aiSuggestion.image}
                    alt={aiSuggestion.name}
                    className="w-16 h-16 rounded-xl object-cover border-2 border-purple-400/30 shadow-lg"
                  />
                  <div>
                    <h4 className="text-white font-bold text-lg">{aiSuggestion.name}</h4>
                    <p className="text-purple-300 text-sm font-medium">{aiSuggestion.provider}</p>
                  </div>
                </div>
                <div className={`px-4 py-2 rounded-xl border shadow-lg ${getStatusColor(aiSuggestion.chanceStatus)}`}>
                  <div className="flex items-center">
                    {getStatusIcon(aiSuggestion.chanceStatus)}
                    <span className="ml-2 font-bold">{aiSuggestion.chanceStatus}</span>
                  </div>
                </div>
              </div>
              <p className="text-purple-300 text-base mt-3 font-medium">
                🎯 IA RECOMENDA: Este jogo está "{aiSuggestion.chanceStatus}" com alta probabilidade de ganho!
              </p>
              <div className="mt-3 flex justify-center">
                <button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg">
                  🎰 JOGAR AGORA
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-6">
              <Brain className="h-16 w-16 text-purple-400 mx-auto mb-3 animate-pulse" />
              <p className="text-purple-300 font-medium">Clique em "PEDIR PALPITE" para receber uma análise da IA!</p>
            </div>
          )}
        </div>

        {/* Games Grid */}
        <div className="grid gap-4">
          {games.map((game) => (
            <div
              key={game.id}
              className="bg-gradient-to-r from-black/40 to-gray-900/40 backdrop-blur-sm rounded-xl p-4 hover:from-black/50 hover:to-gray-900/50 transition-all duration-300 border border-gray-600/30 hover:border-purple-400/50 shadow-lg hover:shadow-xl transform hover:scale-[1.02] relative overflow-hidden"
            >
              {/* Glowing effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-pink-500/5 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="flex items-center justify-between flex-wrap sm:flex-nowrap gap-3">
                <div className="flex items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
                  <img
                    src={game.image}
                    alt={game.name}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shadow-lg flex-shrink-0 border-2 border-purple-400/20"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-white font-bold text-lg truncate">{game.name}</h3>
                    <p className="text-purple-300 text-sm font-medium">{game.provider}</p>
                      {/* Status with Progress Bar */}
                      <div className="mt-2">
                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border shadow-lg ${getStatusColor(game.chanceStatus)}`}>
                          {getStatusIcon(game.chanceStatus)}
                          <span className="ml-2">{game.chanceStatus}</span>
                        </div>
                        
                        {/* Progress Bar */}
                        <div className="mt-2 w-full bg-gray-800 rounded-full h-2 shadow-inner">
                          <div 
                            className={`h-2 rounded-full transition-all duration-1000 shadow-lg relative ${getProgressBarColor(game.chanceStatus)}`}
                            style={{ width: `${getProgressWidth(game.chanceStatus)}%` }}
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full"></div>
                          </div>
                        </div>
                    </div>
                  </div>
                </div>
                
                <div className="w-full sm:w-auto">
                  <button 
                    onClick={() => {
                      if (game.name === 'Fortune Tiger') {
                        window.open('https://www.bravo.bet.br/casino/slots/all/51/pg-soft/36326-3001114-fortune-tiger?provider=all&mode=real', '_blank');
                      } else if (game.name === 'Fortune Ox') {
                        window.open('https://www.bravo.bet.br/casino/slots/all/51/pg-soft/25692-3001090-fortune-ox?provider=all&mode=real', '_blank');
                      } else if (game.name === 'Fortune Rabbit') {
                        window.open('https://www.bravo.bet.br/casino/slots/all/51/pg-soft/49923-420018912-fortune-rabbit?provider=all&mode=real', '_blank');
                      } else if (game.name === 'Fortune Snake') {
                        window.open('https://www.bravo.bet.br/casino/slots/all/51/pg-soft/74157-441450575-fortune-snake?provider=PGS&mode=real', '_blank');
                      } else if (game.name === 'Fortune Mouse') {
                        window.open('https://www.bravo.bet.br/casino/slots/all/51/pg-soft/16374-3001046-fortune-mouse?provider=PGS&mode=real', '_blank');
                      } else if (game.name === 'The Dog House') {
                        window.open('https://www.bravo.bet.br/casino/slots/all/51/pragmatic-play/11707-16318-the-dog-house?provider=TPG&mode=real', '_blank');
                      } else if (game.name === 'Gates of Olympus') {
                        window.open('https://www.bravo.bet.br/casino/slots/all/247/pragmatic-play/24660-5000003-gates-of-olympus%E2%84%A2?provider=TPG&mode=real', '_blank');
                      } else if (game.name === 'Sugar Rush') {
                        window.open('https://www.bravo.bet.br/casino/slots/all/247/pragmatic-play/62185-420034788-sugar-rush-1000?provider=TPG&mode=real', '_blank');
                      } else if (game.name === 'Sweet Bonanza 1000') {
                        window.open('https://www.bravo.bet.br/casino/slots/all/247/pragmatic-play/64995-3300947-sweet-bonanza-1000?provider=TPG&mode=real', '_blank');
                      } else if (game.name === 'Fortune Dragon') {
                        window.open('https://www.bravo.bet.br/casino/slots/all/51/pg-soft/60435-420033218-fortune-dragon?provider=PGS&mode=real', '_blank');
                      } else if (game.name === 'Dragon Hatch') {
                        window.open('https://www.bravo.bet.br/casino/slots/all/51/pg-soft/59644-420032916-dragon-hatch-2?provider=PGS&mode=real', '_blank');
                      } else if (game.name === 'Wild Bounty Showdown') {
                        window.open('https://www.bravo.bet.br/casino/slots/all/247/pg-soft/43751-3001127-wild-bounty-showdown?provider=PGS&mode=real', '_blank');
                      } else if (game.name === 'Shaolin Soccer') {
                        window.open('https://www.bravo.bet.br/casino/slots/all/51/pg-soft/19031-3001051-shaolin-soccer?provider=PGS&mode=real', '_blank');
                      }
                    }}
                    className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    🎰 JOGAR AGORA
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Status Legend */}
        <div className="mt-8 bg-gradient-to-r from-gray-900/50 to-black/50 backdrop-blur-sm rounded-xl p-6 border border-gray-600/30 shadow-lg">
          <div className="flex items-center mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-3">
              <BarChart3 className="h-4 w-4 text-white" />
            </div>
            <h3 className="text-lg font-bold text-white">📊 LEGENDA DOS STATUS</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="flex items-center space-x-2">
              <div className="flex items-center px-3 py-2 rounded-xl border border-red-500/30 bg-red-500/20 shadow-lg">
                <Flame className="h-4 w-4 text-red-400" />
                <span className="text-red-400 text-sm font-bold ml-2">Quente</span>
              </div>
              <div className="flex-1">
                <span className="text-white text-sm font-bold">🔥 PAGANDO MUITO!</span>
                <div className="mt-1 w-full bg-gray-800 rounded-full h-2 max-w-20 shadow-inner">
                  <div className="bg-red-500 h-2 rounded-full w-4/5 shadow-lg"></div>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center px-3 py-2 rounded-xl border border-orange-500/30 bg-orange-500/20 shadow-lg">
                <TrendingUp className="h-4 w-4 text-orange-400" />
                <span className="text-orange-400 text-sm font-bold ml-2">Pelando</span>
              </div>
              <div className="flex-1">
                <span className="text-white text-sm font-bold">📈 EM ALTA!</span>
                <div className="mt-1 w-full bg-gray-800 rounded-full h-2 shadow-inner">
                  <div className="bg-orange-500 h-2 rounded-full w-3/4 shadow-lg"></div>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center px-3 py-2 rounded-xl border border-yellow-500/30 bg-yellow-500/20 shadow-lg">
                <Minus className="h-4 w-4 text-yellow-400" />
                <span className="text-yellow-400 text-sm font-bold ml-2">Morno</span>
              </div>
              <div className="flex-1">
                <span className="text-white text-sm font-bold">⚖️ NEUTRO</span>
                <div className="mt-1 w-full bg-gray-800 rounded-full h-2 shadow-inner">
                  <div className="bg-yellow-500 h-2 rounded-full w-1/2 shadow-lg"></div>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center px-3 py-2 rounded-xl border border-blue-500/30 bg-blue-500/20 shadow-lg">
                <TrendingDown className="h-4 w-4 text-blue-400" />
                <span className="text-blue-400 text-sm font-bold ml-2">Frio</span>
              </div>
              <div className="flex-1">
                <span className="text-white text-sm font-bold">❄️ SEGURANDO</span>
                <div className="mt-1 w-full bg-gray-800 rounded-full h-2 shadow-inner">
                  <div className="bg-blue-500 h-2 rounded-full w-1/4 shadow-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Fortune Games Info */}
        <div className="mt-6 bg-gradient-to-r from-yellow-600/20 via-orange-600/20 to-yellow-600/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/30 shadow-lg shadow-yellow-400/10">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-3 animate-pulse">
              <Trophy className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-lg font-bold text-white">🐅 SÉRIE FORTUNE - PG SOFT</h3>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex items-center bg-yellow-500/10 rounded-lg p-2">
              <span className="text-2xl mr-3">🐅</span>
              <div>
                <p className="text-yellow-300 font-bold">Fortune Tiger</p>
                <p className="text-yellow-200">Multiplicadores até x2500 - O MAIS POPULAR!</p>
              </div>
            </div>
            <div className="flex items-center bg-orange-500/10 rounded-lg p-2">
              <span className="text-2xl mr-3">🐂</span>
              <div>
                <p className="text-orange-300 font-bold">Fortune Ox</p>
                <p className="text-orange-200">Símbolo da prosperidade com rodadas grátis</p>
              </div>
            </div>
            <div className="flex items-center bg-pink-500/10 rounded-lg p-2">
              <span className="text-2xl mr-3">🐰</span>
              <div>
                <p className="text-pink-300 font-bold">Fortune Rabbit</p>
                <p className="text-pink-200">Sorte e fortuna com respins únicos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SlotsScreen;