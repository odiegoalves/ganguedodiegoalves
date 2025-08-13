import React, { useState, useEffect } from 'react';
import { 
  Gamepad2, 
  Gift, 
  Trophy, 
  BarChart3, 
  Users, 
  ShoppingBag, 
  History,
  ArrowRight,
  Coins,
  Star,
  TrendingUp,
  DollarSign,
  User,
  Flame,
  X
} from 'lucide-react';
import { Screen } from '../MainApp';
import { useAuth } from '../../contexts/AuthContext';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
}

interface AnimationResult {
  id: string;
  username: string;
  action: 'ganhou' | 'sacou';
  amount: number;
  game?: string;
  timestamp: number;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const [animationResults, setAnimationResults] = useState<AnimationResult[]>([]);
  const [showWelcomeBonus, setShowWelcomeBonus] = useState(true);
  const [pulsingCard, setPulsingCard] = useState<number | null>(null);

  // Sistema de nomes infinitos
  const firstNames = [
    'Gabriel', 'Lucas', 'Rafael', 'Bruno', 'Diego', 'Matheus', 'Felipe', 'João', 'Pedro', 'André',
    'Thiago', 'Gustavo', 'Henrique', 'Vinicius', 'Rodrigo', 'Leonardo', 'Marcelo', 'Fabio', 'Carlos', 'Daniel',
    'Alexandre', 'Fernando', 'Renato', 'Julio', 'Roberto', 'Antonio', 'José', 'Paulo', 'Marcos', 'Luiz',
    'Eduardo', 'Ricardo', 'Sergio', 'Claudio', 'Ronaldo', 'Adriano', 'Wellington', 'Everton', 'Leandro', 'Cristiano',
    'Flavio', 'Gilberto', 'Hamilton', 'Igor', 'Jeferson', 'Kevin', 'Luciano', 'Mauricio', 'Nathan', 'Oscar',
    'Patrick', 'Quincy', 'Renan', 'Samuel', 'Tiago', 'Ulisses', 'Victor', 'Wagner', 'Xavier', 'Yuri',
    'Alan', 'Breno', 'Caio', 'Davi', 'Erick', 'Guilherme', 'Hugo', 'Ivan', 'Jadson', 'Keno',
    'Luan', 'Maicon', 'Nino', 'Otávio', 'Pablo', 'Rony', 'Talles', 'Uendel', 'Vitinho', 'Wesley'
  ];

  const lastNames = [
    'Silva', 'Santos', 'Oliveira', 'Costa', 'Almeida', 'Lima', 'Rodrigues', 'Pereira', 'Martins', 'Ferreira',
    'Barbosa', 'Ribeiro', 'Souza', 'Carvalho', 'Nascimento', 'Gomes', 'Dias', 'Moreira', 'Eduardo', 'Rocha',
    'Pinto', 'Castro', 'Vieira', 'Cesar', 'Mendes', 'Carlos', 'Roberto', 'Henrique', 'Vinicius', 'Fernando',
    'Alves', 'Reis', 'Campos', 'Lopes', 'Andrade', 'Torres', 'Cunha', 'Cardoso', 'Freitas', 'Moura',
    'Batista', 'Teixeira', 'Correia', 'Monteiro', 'Ramos', 'Hugo', 'Pires', 'Duarte', 'Machado', 'Kardec',
    'Garcia', 'Douglas', 'Paraíba', 'Vegetti', 'Rustico', 'Venezuela', 'Magno', 'Carioca', 'Safadão',
    'Pikachu', 'Rafael', 'Cebolinha', 'Corinthians', 'Flamengo', 'Atlético', 'Chile', 'Bombeiro', 'Bahia', 'Goiás',
    'Athletico', 'Fortaleza', 'Botafogo', 'Bayern', 'Palmeiras', 'Ceará', 'Arão', 'Grêmio', 'Soteldo', 'Welison',
    'Cabral', 'Guimarães', 'Real', 'Luiz', 'Royal', 'Manchester', 'Jesus', 'Newcastle', 'Orlando', 'Paquetá',
    'Zenit', 'Hilal', 'Shanghai', 'Coutinho', 'Besiktas', 'Tottenham', 'Tonali', 'Porto', 'Junior', 'Fulham',
    'Andebol', 'Alberto', 'Neto', 'Junior', 'Filho', 'Sobrinho', 'Nunes', 'Melo', 'Azevedo', 'Barros',
    'Cavalcanti', 'Dantas', 'Espinoza', 'Farias', 'Galvão', 'Herrera', 'Iglesias', 'Jimenez', 'Klein', 'Lacerda'
  ];

  const nicknames = [
    'Tigre', 'Leão', 'Águia', 'Falcão', 'Pantera', 'Lobo', 'Tubarão', 'Cobra', 'Dragão', 'Fenix',
    'Raio', 'Trovão', 'Relâmpago', 'Furacão', 'Tornado', 'Vulcão', 'Meteoro', 'Cometa', 'Estrela', 'Sol',
    'Lua', 'Marte', 'Zeus', 'Thor', 'Hades', 'Poseidon', 'Apolo', 'Ares', 'Hermes', 'Atlas',
    'Titan', 'Gladiador', 'Guerreiro', 'Samurai', 'Ninja', 'Viking', 'Spartano', 'Romano', 'Celta', 'Bárbaro',
    'Rei', 'Príncipe', 'Duque', 'Conde', 'Barão', 'Lorde', 'Mestre', 'Chefe', 'Boss', 'Alpha',
    'Beta', 'Gama', 'Delta', 'Omega', 'Prime', 'Max', 'Ultra', 'Super', 'Mega', 'Hiper',
    'Turbo', 'Nitro', 'Boost', 'Power', 'Force', 'Speed', 'Flash', 'Sonic', 'Rocket', 'Jet'
  ];

  const usedNames = new Set<string>();

  const generateUniqueName = () => {
    let attempts = 0;
    let name = '';
    
    do {
      const nameType = Math.random();
      
      if (nameType < 0.6) {
        // Nome + Sobrenome (60%)
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        name = `${firstName} ${lastName}`;
      } else if (nameType < 0.8) {
        // Nome + Nickname (20%)
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const nickname = nicknames[Math.floor(Math.random() * nicknames.length)];
        name = `${firstName} ${nickname}`;
      } else {
        // Nickname + Sobrenome (20%)
        const nickname = nicknames[Math.floor(Math.random() * nicknames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        name = `${nickname} ${lastName}`;
      }
      
      // Se já usamos muitos nomes, limpar o cache
      if (usedNames.size > 1000) {
        usedNames.clear();
      }
      
      attempts++;
    } while (usedNames.has(name) && attempts < 10);
    
    usedNames.add(name);
    return name;
  };

  // Jogos disponíveis
  const games = [
    'Fortune Tiger', 'Fortune Ox', 'Fortune Rabbit', 'Gates of Olympus',
    'Sweet Bonanza', 'The Dog House', 'Starlight Princess', 'Big Bass Bonanza',
    'Fruit Party', 'Hand of Midas', 'Wolf Gold', 'Mustang Gold',
    'Great Rhino', 'Buffalo King', 'Chilli Heat', 'Extra Juicy'
  ];

  useEffect(() => {
    const generateRandomResult = () => {
      const isWin = Math.random() > 0.3; // 70% chance de ganho, 30% de saque
      const randomUsername = generateUniqueName();
      const randomGame = games[Math.floor(Math.random() * games.length)];
      
      let amount;
      if (isWin) {
        // Valores de ganho mais realistas
        const winTypes = [
          () => Math.floor(Math.random() * 500) + 50,    // 50-550
          () => Math.floor(Math.random() * 1000) + 500,  // 500-1500
          () => Math.floor(Math.random() * 2000) + 1000, // 1000-3000
          () => Math.floor(Math.random() * 5000) + 2000  // 2000-7000 (mais raro)
        ];
        const weightedChoice = Math.random();
        if (weightedChoice < 0.6) amount = winTypes[0]();
        else if (weightedChoice < 0.85) amount = winTypes[1]();
        else if (weightedChoice < 0.95) amount = winTypes[2]();
        else amount = winTypes[3]();
      } else {
        // Valores de saque
        amount = Math.floor(Math.random() * 1000) + 100; // 100-1100
      }

      const newResult: AnimationResult = {
        id: Date.now().toString() + Math.random(),
        username: randomUsername,
        action: isWin ? 'ganhou' : 'sacou',
        amount,
        game: isWin ? randomGame : undefined,
        timestamp: Date.now()
      };

      setAnimationResults(prev => {
        const updated = [...prev, newResult];
        // Manter apenas os últimos 10 resultados para a animação
        return updated.slice(-10);
      });

      // Remover o resultado após 33 segundos (tempo da animação completa + buffer)
      setTimeout(() => {
        setAnimationResults(prev => prev.filter(result => result.id !== newResult.id));
      }, 33000);
    };

    // Gerar primeiro resultado imediatamente
    generateRandomResult();

    // Gerar novos resultados a cada 3 segundos
    const interval = setInterval(generateRandomResult, 3000);

    return () => clearInterval(interval);
  }, []);

  // Efeito de pulsação nos cards
  useEffect(() => {
    const interval = setInterval(() => {
      setPulsingCard(Math.floor(Math.random() * 6));
      setTimeout(() => setPulsingCard(null), 2000);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const gameOptions = [
    {
      title: 'Slots',
      icon: Gamepad2,
      description: 'Fortune Tiger, Gates of Olympus e mais jogos com análise de probabilidade em tempo real',
      color: 'from-purple-600 to-pink-600',
      screen: 'slots' as Screen,
      badge: 'HOT',
      multiplier: 'x2500',
      winChance: '89%'
    },
    {
      title: 'Raspadinhas',
      icon: Gift,
      description: 'Ganhe pontos todos os dias com raspadinhas grátis e compre pacotes especiais na Loja VIP',
      color: 'from-green-600 to-emerald-600',
      screen: 'scratches' as Screen,
      badge: 'GRÁTIS',
      multiplier: 'x250',
      winChance: '95%'
    },
    {
      title: 'Futebol Brasileiro',
      icon: Trophy,
      description: 'Apostas no Brasileirão com odds atualizadas em tempo real e análises da IA',
      color: 'from-blue-600 to-cyan-600',
      screen: 'football' as Screen,
      badge: 'AO VIVO',
      multiplier: 'x15',
      winChance: '78%'
    },
    {
      title: 'Análise de Times',
      icon: BarChart3,
      description: 'Estatísticas completas, probabilidades e previsões da IA para todos os times da Série A',
      color: 'from-orange-600 to-red-600',
      screen: 'teams' as Screen,
      badge: 'IA',
      multiplier: 'x8',
      winChance: '92%'
    },
    {
      title: 'Ranking da Gangue',
      icon: Users,
      description: 'Compete com outros jogadores da Gangue, suba de nível e ganhe recompensas exclusivas',
      color: 'from-yellow-600 to-orange-600',
      screen: 'ranking' as Screen,
      badge: 'TOP',
      multiplier: 'x100',
      winChance: '85%'
    },
    {
      title: 'Loja VIP',
      icon: ShoppingBag,
      description: 'Troque seus pontos por medalhas, vantagens especiais, produtos físicos e prêmios em dinheiro',
      color: 'from-indigo-600 to-purple-600',
      screen: 'vipstore' as Screen,
      badge: 'VIP',
      multiplier: 'CASH',
      winChance: '100%'
    }
  ];

  const getUserLevel = (points: number) => {
    if (points >= 5000) return 'VIP';
    if (points >= 2000) return 'Diamond';
    if (points >= 1000) return 'Platinum';
    if (points >= 500) return 'Gold';
    if (points >= 200) return 'Silver';
    return 'Bronze';
  };

  const getNextLevelPoints = (points: number) => {
    if (points >= 5000) return 5000;
    if (points >= 2000) return 5000;
    if (points >= 1000) return 2000;
    if (points >= 500) return 1000;
    if (points >= 200) return 500;
    return 200;
  };

  const getLevelProgress = (points: number) => {
    if (points >= 5000) return 100;
    if (points >= 2000) return ((points - 2000) / 3000) * 100;
    if (points >= 1000) return ((points - 1000) / 1000) * 100;
    if (points >= 500) return ((points - 500) / 500) * 100;
    if (points >= 200) return ((points - 200) / 300) * 100;
    return (points / 200) * 100;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-400/10 rounded-full animate-pulse"></div>
        <div className="absolute top-32 right-16 w-16 h-16 bg-green-400/10 rounded-full animate-bounce"></div>
        <div className="absolute bottom-32 left-20 w-24 h-24 bg-purple-400/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-16 right-12 w-12 h-12 bg-blue-400/10 rounded-full animate-bounce"></div>
      </div>

      {/* Header */}
      <div className="bg-black/30 backdrop-blur-md p-6 border-b border-yellow-500/20 relative">
        {/* Glowing effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/5 via-transparent to-purple-500/5"></div>
        
        {/* App Title */}
        <div className="text-center mb-4 relative">
          <div className="flex items-center justify-center mb-2">
            <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-2 animate-pulse">
              <Trophy className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
              Gangue do Diego
            </h1>
            <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center ml-2 animate-pulse">
              <Trophy className="h-5 w-5 text-white" />
            </div>
          </div>
          <p className="text-yellow-200 text-sm font-medium">🎰 Plataforma Premium de Apostas 🎰</p>
          <div className="flex items-center justify-center mt-2 space-x-4">
            <div className="flex items-center bg-green-500/20 rounded-full px-3 py-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
              <span className="text-green-400 text-xs font-bold">ONLINE</span>
            </div>
            <div className="flex items-center bg-yellow-500/20 rounded-full px-3 py-1">
              <Coins className="h-3 w-3 text-yellow-400 mr-1" />
              <span className="text-yellow-400 text-xs font-bold">PAGANDO</span>
            </div>
          </div>
        </div>

        {/* User Profile Header */}
        <div className="flex items-center justify-between mb-6 relative">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-full flex items-center justify-center overflow-hidden border-2 border-yellow-400/50 shadow-lg shadow-yellow-400/25">
                {user?.photo ? (
                  <img
                    src={user.photo}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="h-8 w-8 text-white" />
                )}
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center border-2 border-gray-900">
                <Star className="h-3 w-3 text-white" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl font-bold text-white">{user?.username}</h2>
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full px-2 py-1">
                  <span className="text-white text-xs font-bold">{getUserLevel(user?.points || 0)}</span>
                </div>
              </div>
              <p className="text-yellow-200 text-sm">{user?.email}</p>
              <div className="flex items-center mt-1 space-x-2">
                <div className="flex items-center bg-blue-500/20 rounded-full px-2 py-1">
                  <Trophy className="h-3 w-3 text-blue-400 mr-1" />
                  <span className="text-blue-400 text-xs font-bold">#{user?.rank || 'N/A'}</span>
                </div>
                <span className="text-gray-400 text-xs">Membro VIP</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="relative">
              <div className="flex items-center bg-gradient-to-r from-yellow-500/30 to-orange-500/30 backdrop-blur-sm rounded-xl px-4 py-3 border border-yellow-400/30 shadow-lg shadow-yellow-400/20">
                <div className="flex items-center">
                  <Coins className="h-6 w-6 text-yellow-400 mr-2 animate-spin" />
                  <div>
                    <span className="text-yellow-400 font-bold text-2xl">{user?.points}</span>
                    <p className="text-yellow-300 text-xs font-medium">PONTOS</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center animate-pulse">
                <span className="text-white text-xs font-bold">+</span>
              </div>
            </div>
          </div>
        </div>

        {/* Welcome Bonus Banner */}
        {showWelcomeBonus && (
          <div className="mb-6 relative">
            <div className="bg-gradient-to-r from-green-600/20 via-emerald-600/20 to-green-600/20 backdrop-blur-sm rounded-xl p-4 border border-green-400/30 shadow-lg shadow-green-400/20 animate-pulse">
              <button
                onClick={() => setShowWelcomeBonus(false)}
                className="absolute top-2 right-2 text-gray-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mr-3">
                    <Gift className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg">🎁 BÔNUS DE BOAS-VINDAS!</h3>
                    <p className="text-green-300 text-sm">Ganhe +500 pontos no seu primeiro depósito!</p>
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('deposit')}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-2 px-4 rounded-lg text-sm transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  RESGATAR
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Animation Results - Ticker Style */}
        <div className="mb-4 h-20 overflow-hidden relative bg-gradient-to-r from-green-600/20 via-yellow-600/20 to-green-600/20 backdrop-blur-sm rounded-xl border border-green-400/30 shadow-lg shadow-green-400/10">
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30 pointer-events-none z-10"></div>
          <div className="p-3">
            <div className="flex items-center mb-2">
              <div className="w-6 h-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mr-2 animate-pulse">
                <TrendingUp className="h-3 w-3 text-white" />
              </div>
              <span className="text-green-400 text-sm font-bold">🔥 GANHOS E SAQUES EM TEMPO REAL 🔥</span>
            </div>
            <div className="relative h-12 overflow-hidden">
              <div className="animate-scroll-ticker flex items-center h-10 whitespace-nowrap">
                {animationResults.map((result) => (
                  <div
                    key={result.id}
                    className={`flex items-center space-x-3 mr-8 px-4 py-2 rounded-lg border ${
                      result.action === 'ganhou' 
                        ? 'bg-gradient-to-r from-green-600/30 to-emerald-600/30 border-green-400/30' 
                        : 'bg-gradient-to-r from-blue-600/30 to-cyan-600/30 border-blue-400/30'
                    }`}
                  >
                    <div className={`w-3 h-3 rounded-full animate-pulse ${
                      result.action === 'ganhou' ? 'bg-green-400' : 'bg-blue-400'
                    }`}></div>
                    <span className="text-white text-sm font-medium">{result.username}</span>
                    <span className={`text-xs ${
                      result.action === 'ganhou' ? 'text-green-400' : 'text-blue-400'
                    }`}>
                      {result.action === 'ganhou' ? '🎉 GANHOU' : '💰 SACOU'}
                    </span>
                    <span className={`font-bold text-sm ${
                      result.action === 'ganhou' ? 'text-green-400' : 'text-blue-400'
                    }`}>
                      R$ {result.amount}
                    </span>
                    {result.game && (
                      <span className="text-gray-400 text-xs">no {result.game}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 backdrop-blur-sm rounded-xl p-3 text-center border border-green-400/30 shadow-lg shadow-green-400/10">
            <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-2">
              <DollarSign className="h-4 w-4 text-white" />
            </div>
            <p className="text-green-400 font-bold text-lg">R$ {user?.totalDeposits || 0}</p>
            <p className="text-green-300 text-xs font-medium">INVESTIDO</p>
          </div>
          <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 backdrop-blur-sm rounded-xl p-3 text-center border border-blue-400/30 shadow-lg shadow-blue-400/10">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-2">
              <Trophy className="h-4 w-4 text-white" />
            </div>
            <p className="text-blue-400 font-bold text-lg">#{user?.rank || 'N/A'}</p>
            <p className="text-blue-300 text-xs font-medium">RANKING</p>
          </div>
          <div className="bg-gradient-to-br from-yellow-600/20 to-orange-600/20 backdrop-blur-sm rounded-xl p-3 text-center border border-yellow-400/30 shadow-lg shadow-yellow-400/10">
            <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-2">
              <Star className="h-4 w-4 text-white" />
            </div>
            <p className="text-yellow-400 font-bold text-lg">
              {getUserLevel(user?.points || 0)}
            </p>
            <p className="text-yellow-300 text-xs font-medium">NÍVEL</p>
          </div>
        </div>
      </div>

      {/* Game Options */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              🎰 JOGOS DISPONÍVEIS 🎰
            </h2>
            <p className="text-yellow-200 text-sm font-medium">Escolha sua modalidade e GANHE MUITO!</p>
          </div>
          <button
            onClick={() => onNavigate('history')}
            className="flex items-center bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-lg px-3 py-2 border border-blue-400/30 text-blue-400 hover:text-blue-300 transition-all hover:scale-105"
          >
            <History className="h-5 w-5 mr-1" />
            <span className="text-sm">Histórico</span>
          </button>
        </div>

        <div className="grid gap-4">
          {gameOptions.map((option, index) => {
            const Icon = option.icon;
            return (
              <button
                key={index}
                onClick={() => onNavigate(option.screen)}
                className={`group relative overflow-hidden bg-gradient-to-br ${option.color}/20 backdrop-blur-sm rounded-xl p-4 transition-all duration-300 transform hover:scale-105 border border-gray-600/30 hover:border-yellow-400/50 shadow-lg hover:shadow-xl ${
                  pulsingCard === index ? 'animate-pulse ring-2 ring-yellow-400/50' : ''
                }`}
              >
                {/* Glowing effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${option.color}/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`relative p-3 rounded-xl bg-gradient-to-r ${option.color} shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                      <Icon className="h-6 w-6 text-white" />
                      <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="text-left flex-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="text-white font-bold text-sm sm:text-lg">{option.title}</h3>
                        <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-bold animate-pulse shadow-lg">
                          {option.badge}
                        </span>
                      </div>
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="flex items-center bg-yellow-500/20 rounded-full px-2 py-1">
                          <span className="text-yellow-400 text-xs font-bold">{option.multiplier}</span>
                        </div>
                        <div className="flex items-center bg-green-500/20 rounded-full px-2 py-1">
                          <span className="text-green-400 text-xs font-bold">{option.winChance}</span>
                        </div>
                      </div>
                      <p className="text-gray-400 text-xs sm:text-sm mt-1 line-clamp-2">{option.description}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <ArrowRight className="h-6 w-6 text-yellow-400 group-hover:text-white transition-colors flex-shrink-0 group-hover:animate-bounce" />
                    <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-2 py-1 rounded-full text-xs font-bold">
                      JOGAR
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Level Progress */}
        <div className="mt-8 bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-purple-600/20 backdrop-blur-sm rounded-xl p-6 border border-purple-400/30 shadow-lg shadow-purple-400/10">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center mr-2">
                <Star className="h-4 w-4 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white">🚀 PROGRESSO DO NÍVEL</h3>
            </div>
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold">
              {getUserLevel(user?.points || 0)}
            </span>
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-300 text-sm">Pontos atuais: {user?.points || 0}</span>
            <span className="text-gray-300 text-sm">
              Próximo: {user && user.points >= 5000 ? 'MAX' : getNextLevelPoints(user?.points || 0)}
            </span>
          </div>
          <div className="bg-gray-800 rounded-full h-4 overflow-hidden shadow-inner">
            <div 
              className="bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 h-4 rounded-full transition-all duration-500 shadow-lg relative"
              style={{ 
                width: `${Math.min(getLevelProgress(user?.points || 0), 100)}%` 
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full"></div>
            </div>
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-400">
            <span>Bronze</span>
            <span>Silver</span>
            <span>Gold</span>
            <span>Platinum</span>
            <span>Diamond</span>
            <span>VIP</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <button
            onClick={() => onNavigate('feed')}
            className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-xl p-4 border border-blue-400/30 hover:border-blue-400/50 transition-all text-left shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="h-6 w-6 text-blue-400" />
              <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold animate-pulse">NOVO</span>
            </div>
            <p className="text-white font-bold text-sm">📱 Ver Feed</p>
            <p className="text-blue-300 text-xs">Compartilhe ganhos</p>
          </button>
          
          <button
            onClick={() => onNavigate('scratches')}
            className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 backdrop-blur-sm rounded-xl p-4 border border-green-400/30 hover:border-green-400/50 transition-all text-left shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <div className="flex items-center justify-between mb-2">
              <Gift className="h-6 w-6 text-green-400" />
              <span className="bg-yellow-500 text-black px-2 py-1 rounded-full text-xs font-bold">GRÁTIS</span>
            </div>
            <p className="text-white font-bold text-sm">🎫 Raspadinha</p>
            <p className="text-green-300 text-xs">
              {user?.dailyScratched ? 'Volte amanhã' : 'Disponível hoje'}
            </p>
          </button>
        </div>

        {/* Hot Games Alert */}
        <div className="mt-6 bg-gradient-to-r from-red-600/20 via-orange-600/20 to-red-600/20 backdrop-blur-sm rounded-xl p-4 border border-red-400/30 shadow-lg shadow-red-400/10 animate-pulse">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center mr-3 animate-bounce">
                <Flame className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-bold">🔥 JOGOS QUENTES AGORA!</h3>
                <p className="text-orange-300 text-sm">Fortune Tiger e Gates of Olympus pagando muito!</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('slots')}
              className="bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white font-bold py-2 px-4 rounded-lg text-sm transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              JOGAR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;