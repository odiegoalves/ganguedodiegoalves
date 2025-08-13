import React, { useState } from 'react';
import { ArrowLeft, Gift, ShoppingBag, CreditCard, Star } from 'lucide-react';
import { Screen } from '../MainApp';
import { useAuth } from '../../contexts/AuthContext';

interface ScratchCardsScreenProps {
  onNavigate: (screen: Screen) => void;
}

const ScratchCardsScreen: React.FC<ScratchCardsScreenProps> = ({ onNavigate }) => {
  const { user, updateUserPoints } = useAuth();
  const [isScratching, setIsScratching] = useState(false);
  const [scratchResult, setScratchResult] = useState<number | null>(null);

  const handleDailyScratch = () => {
    if (user?.dailyScratched) {
      alert('Você já resgatou sua raspadinha grátis hoje!');
      return;
    }

    setIsScratching(true);
    
    // Simular animação de raspadinha
    setTimeout(() => {
      const prizes = [10, 25, 50, 100, 250];
      const randomPrize = prizes[Math.floor(Math.random() * prizes.length)];
      setScratchResult(randomPrize);
      
      // Atualizar pontos do usuário
      if (user) {
        updateUserPoints(user.points + randomPrize);
        
        // Marcar como já usado hoje
        const updatedUser = { ...user, dailyScratched: true, lastScratched: new Date().toDateString() };
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        
        // Atualizar no array de usuários
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex((u: any) => u.id === user.id);
        if (userIndex !== -1) {
          users[userIndex].dailyScratched = true;
          users[userIndex].lastScratched = new Date().toDateString();
          localStorage.setItem('users', JSON.stringify(users));
        }
      }
      
      setIsScratching(false);
    }, 3000);
  };

  const resetDailyScratch = () => {
    setScratchResult(null);
    // Para demo, permitir resetar
    if (user) {
      const updatedUser = { ...user, dailyScratched: false };
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    }
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center text-white hover:text-green-400 transition-colors"
          >
            <ArrowLeft className="h-6 w-6 mr-2" />
            <span>Voltar</span>
          </button>
          <div className="flex items-center bg-yellow-600/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <Star className="h-5 w-5 text-yellow-400 mr-2" />
            <span className="text-yellow-400 font-bold">{user?.points}</span>
          </div>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Gift className="h-8 w-8 text-green-400 mr-2" />
            <h1 className="text-3xl font-bold text-white">Raspadinhas</h1>
          </div>
          <p className="text-green-200">Ganhe pontos com sorte todos os dias!</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 space-y-6">
        {/* Daily Free Scratch */}
        <div className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 backdrop-blur-sm rounded-xl p-6 border border-green-600/30">
          <div className="text-center mb-6">
            <Gift className="h-16 w-16 text-green-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Raspadinha Grátis Diária</h2>
            <p className="text-green-200">Resgate uma raspadinha grátis todos os dias!</p>
          </div>

          {!user?.dailyScratched && !isScratching && scratchResult === null && (
            <div className="text-center">
              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-8 mb-4 mx-auto max-w-sm">
                <div className="text-6xl mb-2">🎫</div>
                <p className="text-black font-bold">Clique para raspar!</p>
              </div>
              <button
                onClick={handleDailyScratch}
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105"
              >
                Resgatar Raspadinha Grátis
              </button>
            </div>
          )}

          {isScratching && (
            <div className="text-center">
              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-8 mb-4 mx-auto max-w-sm animate-pulse">
                <div className="text-6xl mb-2">✨</div>
                <p className="text-black font-bold">Raspando...</p>
              </div>
              <div className="flex justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-400"></div>
              </div>
            </div>
          )}

          {scratchResult !== null && (
            <div className="text-center">
              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-8 mb-4 mx-auto max-w-sm">
                <div className="text-6xl mb-2">🎉</div>
                <p className="text-black font-bold text-2xl">+{scratchResult} pontos!</p>
              </div>
              <p className="text-green-400 font-bold text-lg mb-4">Parabéns! Você ganhou {scratchResult} pontos!</p>
              <button
                onClick={resetDailyScratch}
                className="bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg text-sm transition-colors"
              >
                Resetar para Demo
              </button>
            </div>
          )}

          {user?.dailyScratched && scratchResult === null && (
            <div className="text-center">
              <div className="bg-gray-700 rounded-xl p-8 mb-4 mx-auto max-w-sm">
                <div className="text-6xl mb-2 opacity-50">🎫</div>
                <p className="text-gray-400 font-bold">Já usado hoje</p>
              </div>
              <p className="text-gray-400">Volte amanhã para uma nova raspadinha grátis!</p>
              <button
                onClick={resetDailyScratch}
                className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm mt-4 transition-colors"
              >
                Resetar para Demo
              </button>
            </div>
          )}
        </div>

        {/* Purchase Options */}
        <div className="grid gap-4">
          <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <div className="flex items-center mb-4">
              <ShoppingBag className="h-6 w-6 text-purple-400 mr-2" />
              <h3 className="text-xl font-bold text-white">Comprar Mais Raspadinhas</h3>
            </div>
            <p className="text-gray-300 mb-4">Acesse nossa Loja VIP para comprar pacotes especiais de raspadinhas com prêmios ainda maiores!</p>
            <button
              onClick={() => onNavigate('vipstore')}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Ir para Loja VIP
            </button>
          </div>

          <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <div className="flex items-center mb-4">
              <CreditCard className="h-6 w-6 text-green-400 mr-2" />
              <h3 className="text-xl font-bold text-white">Depositar para Ganhar Raspadinhas</h3>
            </div>
            <p className="text-gray-300 mb-4">Faça um depósito e ganhe raspadinhas bônus baseadas no valor depositado!</p>
            <div className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-lg p-4 mb-4">
              <p className="text-green-400 font-bold text-sm">💡 Bônus especial:</p>
              <ul className="text-green-300 text-sm mt-2 space-y-1">
                <li>• R$ 50+ = 2 raspadinhas extras</li>
                <li>• R$ 100+ = 5 raspadinhas extras</li>
                <li>• R$ 200+ = 10 raspadinhas extras</li>
              </ul>
            </div>
            <button
              onClick={() => onNavigate('deposit')}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Fazer Depósito
            </button>
          </div>
        </div>

        {/* Info Card */}
        <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 backdrop-blur-sm rounded-xl p-6 border border-blue-600/30">
          <h3 className="text-lg font-bold text-white mb-3">ℹ️ Como Funcionam as Raspadinhas</h3>
          <div className="space-y-2 text-sm text-blue-200">
            <p>• Resgate 1 raspadinha grátis por dia</p>
            <p>• Prêmios variam de 10 a 250 pontos</p>
            <p>• Compre pacotes especiais na Loja VIP</p>
            <p>• Deposite para ganhar raspadinhas extras</p>
            <p>• Use os pontos para resgatar prêmios</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScratchCardsScreen;