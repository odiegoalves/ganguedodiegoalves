import React, { useState } from 'react';
import { ArrowLeft, Medal, Star, Gift, DollarSign, ShoppingBag, Crown } from 'lucide-react';
import { Screen } from '../MainApp';
import { useAuth } from '../../contexts/AuthContext';

interface VipStoreScreenProps {
  onNavigate: (screen: Screen) => void;
}

type StoreTab = 'medals' | 'advantages' | 'physical' | 'prizes';

interface StoreItem {
  id: number;
  name: string;
  description: string;
  cost: number;
  icon: string;
  category: StoreTab;
  available: boolean;
  discount?: number;
}

const VipStoreScreen: React.FC<VipStoreScreenProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<StoreTab>('medals');
  const { user, updateUserPoints } = useAuth();

  const storeItems: StoreItem[] = [
    // Medals
    {
      id: 1,
      name: 'Player em Chamas',
      description: 'Medalha especial para apostadores em sequência de vitórias',
      cost: 250,
      icon: '🔥',
      category: 'medals',
      available: true
    },
    {
      id: 2,
      name: 'Amuleto da Sorte',
      description: 'Aumenta suas chances em 5% por 7 dias',
      cost: 400,
      icon: '🍀',
      category: 'medals',
      available: true,
      discount: 20
    },
    {
      id: 3,
      name: 'Mestre dos Palpites',
      description: 'Para quem acerta 10 palpites seguidos',
      cost: 500,
      icon: '🎯',
      category: 'medals',
      available: true
    },

    // Advantages
    {
      id: 4,
      name: '1 Raspadinha Extra',
      description: 'Ganhe uma raspadinha adicional hoje',
      cost: 50,
      icon: '🎫',
      category: 'advantages',
      available: true
    },
    {
      id: 5,
      name: 'Perfil em Destaque',
      description: 'Seu perfil fica em destaque no ranking por 3 dias',
      cost: 150,
      icon: '⭐',
      category: 'advantages',
      available: true
    },
    {
      id: 6,
      name: 'Bônus em Dobro',
      description: 'Próximo depósito com bônus dobrado',
      cost: 300,
      icon: '💰',
      category: 'advantages',
      available: true,
      discount: 15
    },
    {
      id: 7,
      name: 'Palpite VIP da IA',
      description: 'Acesso aos palpites premium por 24h',
      cost: 100,
      icon: '🤖',
      category: 'advantages',
      available: true
    },

    // Physical
    {
      id: 8,
      name: 'Caneca Personalizada da Gangue',
      description: 'Caneca exclusiva com seu nome de usuário',
      cost: 800,
      icon: '☕',
      category: 'physical',
      available: true
    },
    {
      id: 9,
      name: 'Camisa Personalizada da Gangue',
      description: 'Camisa oficial com seu nick bordado',
      cost: 1200,
      icon: '👕',
      category: 'physical',
      available: true,
      discount: 25
    },
    {
      id: 10,
      name: 'Kit Mimos do Diego Alves',
      description: 'Kit especial com produtos exclusivos',
      cost: 2000,
      icon: '📦',
      category: 'physical',
      available: false
    },

    // Prizes
    {
      id: 11,
      name: 'R$ 20,00 PIX',
      description: 'Saque direto para sua conta via PIX',
      cost: 400,
      icon: '💵',
      category: 'prizes',
      available: true
    },
    {
      id: 12,
      name: 'R$ 50,00 PIX',
      description: 'Saque direto para sua conta via PIX',
      cost: 950,
      icon: '💸',
      category: 'prizes',
      available: true,
      discount: 5
    },
    {
      id: 13,
      name: 'R$ 100,00 PIX',
      description: 'Saque direto para sua conta via PIX',
      cost: 1800,
      icon: '💰',
      category: 'prizes',
      available: true,
      discount: 10
    }
  ];

  const tabs = [
    { id: 'medals' as StoreTab, name: 'Medalhas', icon: Medal, color: 'text-yellow-400' },
    { id: 'advantages' as StoreTab, name: 'Vantagens', icon: Star, color: 'text-purple-400' },
    { id: 'physical' as StoreTab, name: 'Físicos', icon: Gift, color: 'text-green-400' },
    { id: 'prizes' as StoreTab, name: 'Prêmios', icon: DollarSign, color: 'text-blue-400' }
  ];

  const filteredItems = storeItems.filter(item => item.category === activeTab);

  const handlePurchase = (item: StoreItem) => {
    if (!user) return;

    const finalCost = item.discount 
      ? Math.floor(item.cost * (1 - item.discount / 100))
      : item.cost;

    if (user.points < finalCost) {
      alert('Pontos insuficientes para este resgate!');
      return;
    }

    const confirmed = window.confirm(
      `Confirmar resgate de "${item.name}" por ${finalCost} pontos?`
    );

    if (confirmed) {
      updateUserPoints(user.points - finalCost);
      
      // Salvar histórico de resgate
      const redeems = JSON.parse(localStorage.getItem('redeems') || '[]');
      redeems.push({
        id: Date.now().toString(),
        userId: user.id,
        itemName: item.name,
        cost: finalCost,
        date: new Date().toISOString()
      });
      localStorage.setItem('redeems', JSON.stringify(redeems));

      alert(`${item.name} resgatado com sucesso!`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center text-white hover:text-purple-400 transition-colors"
          >
            <ArrowLeft className="h-6 w-6 mr-2" />
            <span>Voltar</span>
          </button>
          <div className="flex items-center bg-yellow-600/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <Crown className="h-5 w-5 text-yellow-400 mr-2" />
            <span className="text-yellow-400 font-bold">{user?.points}</span>
          </div>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <ShoppingBag className="h-8 w-8 text-purple-400 mr-2" />
            <h1 className="text-3xl font-bold text-white">Loja VIP</h1>
          </div>
          <p className="text-purple-200">Resgate prêmios exclusivos com seus pontos</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-black/10 backdrop-blur-sm border-b border-gray-700">
        <div className="flex overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-0 p-4 text-center transition-all ${
                  activeTab === tab.id
                    ? 'bg-purple-600/30 border-b-2 border-purple-400'
                    : 'hover:bg-gray-800/50'
                }`}
              >
                <Icon className={`h-5 w-5 mx-auto mb-1 ${tab.color}`} />
                <span className={`text-sm font-medium ${
                  activeTab === tab.id ? 'text-white' : 'text-gray-400'
                }`}>
                  {tab.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Items Grid */}
      <div className="p-6">
        <div className="grid gap-4">
          {filteredItems.map((item) => {
            const finalCost = item.discount 
              ? Math.floor(item.cost * (1 - item.discount / 100))
              : item.cost;
            const canAfford = user && user.points >= finalCost;

            return (
              <div
                key={item.id}
                className={`bg-black/30 backdrop-blur-sm rounded-xl p-4 border transition-all ${
                  item.available 
                    ? 'border-gray-700 hover:border-gray-600' 
                    : 'border-gray-800 opacity-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="text-4xl">{item.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="text-white font-bold">{item.name}</h3>
                        {item.discount && (
                          <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                            -{item.discount}%
                          </span>
                        )}
                        {!item.available && (
                          <span className="bg-gray-600 text-white px-2 py-1 rounded text-xs">
                            Esgotado
                          </span>
                        )}
                      </div>
                      <p className="text-gray-400 text-sm mt-1">{item.description}</p>
                    </div>
                  </div>
                  
                  <div className="text-right ml-4">
                    <div className="mb-2">
                      {item.discount && (
                        <p className="text-gray-500 text-sm line-through">{item.cost} pts</p>
                      )}
                      <p className="text-yellow-400 font-bold text-lg">{finalCost} pts</p>
                    </div>
                    
                    <button
                      onClick={() => handlePurchase(item)}
                      disabled={!item.available || !canAfford}
                      className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                        !item.available
                          ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                          : !canAfford
                            ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                            : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white transform hover:scale-105'
                      }`}
                    >
                      {!item.available 
                        ? 'Indisponível' 
                        : !canAfford 
                          ? 'Pontos Insuficientes'
                          : 'Resgatar'
                      }
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">Nenhum item disponível nesta categoria</p>
          </div>
        )}

        {/* Info Card */}
        <div className="mt-8 bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-xl p-6 border border-blue-600/30">
          <h3 className="text-lg font-bold text-white mb-3">ℹ️ Como Ganhar Mais Pontos</h3>
          <div className="space-y-2 text-sm text-blue-200">
            <p>• Resgate raspadinhas diárias grátis</p>
            <p>• Faça depósitos para ganhar bônus</p>
            <p>• Participe do ranking da Gangue</p>
            <p>• Use os palpites da IA</p>
            <p>• Interaja no feed da comunidade</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VipStoreScreen;