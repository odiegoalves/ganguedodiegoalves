import React, { useState, useEffect } from 'react';
import { ArrowLeft, Trophy, Medal, Crown, Star, Users, TrendingUp } from 'lucide-react';
import { Screen } from '../MainApp';
import { useAuth } from '../../contexts/AuthContext';

interface RankingScreenProps {
  onNavigate: (screen: Screen) => void;
}

interface RankedUser {
  id: string;
  username: string;
  points: number;
  totalDeposits: number;
  position: number;
  level: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | 'VIP';
}

const RankingScreen: React.FC<RankingScreenProps> = ({ onNavigate }) => {
  const [rankedUsers, setRankedUsers] = useState<RankedUser[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    loadRanking();
  }, []);

  const loadRanking = () => {
    // Carregar usuários do localStorage e ordenar por pontos
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    const ranked = users
      .map((u: any, index: number) => ({
        id: u.id,
        username: u.username,
        points: u.points || 0,
        totalDeposits: u.totalDeposits || 0,
        position: index + 1,
        level: getUserLevel(u.points || 0)
      }))
      .sort((a: RankedUser, b: RankedUser) => b.points - a.points)
      .map((u: RankedUser, index: number) => ({
        ...u,
        position: index + 1
      }));

    setRankedUsers(ranked);

    // Atualizar posição do usuário atual
    if (user) {
      const userRank = ranked.find(u => u.id === user.id)?.position || 0;
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const userIndex = users.findIndex((u: any) => u.id === user.id);
      if (userIndex !== -1) {
        users[userIndex].rank = userRank;
        localStorage.setItem('users', JSON.stringify(users));
      }
    }
  };

  const getUserLevel = (points: number): RankedUser['level'] => {
    if (points >= 5000) return 'VIP';
    if (points >= 2000) return 'Diamond';
    if (points >= 1000) return 'Platinum';
    if (points >= 500) return 'Gold';
    if (points >= 200) return 'Silver';
    return 'Bronze';
  };

  const getLevelColor = (level: RankedUser['level']) => {
    switch (level) {
      case 'VIP': return 'text-purple-400 bg-purple-500/20';
      case 'Diamond': return 'text-cyan-400 bg-cyan-500/20';
      case 'Platinum': return 'text-gray-300 bg-gray-500/20';
      case 'Gold': return 'text-yellow-400 bg-yellow-500/20';
      case 'Silver': return 'text-gray-400 bg-gray-600/20';
      case 'Bronze': return 'text-orange-400 bg-orange-600/20';
      default: return 'text-gray-500 bg-gray-700/20';
    }
  };

  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1: return <Crown className="h-6 w-6 text-yellow-400" />;
      case 2: return <Medal className="h-6 w-6 text-gray-400" />;
      case 3: return <Medal className="h-6 w-6 text-orange-400" />;
      default: return <span className="text-gray-400 font-bold">#{position}</span>;
    }
  };

  const getPositionBg = (position: number) => {
    switch (position) {
      case 1: return 'bg-gradient-to-r from-yellow-600/30 to-orange-600/30 border-yellow-600/50';
      case 2: return 'bg-gradient-to-r from-gray-500/30 to-gray-600/30 border-gray-500/50';
      case 3: return 'bg-gradient-to-r from-orange-600/30 to-red-600/30 border-orange-600/50';
      default: return 'bg-black/30 border-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm p-6">
        <div className="flex items-center mb-4">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center text-white hover:text-purple-400 transition-colors"
          >
            <ArrowLeft className="h-6 w-6 mr-2" />
            <span>Voltar</span>
          </button>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Trophy className="h-8 w-8 text-yellow-400 mr-2" />
            <h1 className="text-3xl font-bold text-white">Ranking da Gangue</h1>
          </div>
          <p className="text-purple-200">Os melhores jogadores da Gangue</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3 text-center">
            <Users className="h-5 w-5 text-blue-400 mx-auto mb-1" />
            <p className="text-blue-400 font-bold">{rankedUsers.length}</p>
            <p className="text-gray-300 text-xs">Jogadores</p>
          </div>
          <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3 text-center">
            <Star className="h-5 w-5 text-yellow-400 mx-auto mb-1" />
            <p className="text-yellow-400 font-bold">
              {rankedUsers.reduce((sum, u) => sum + u.points, 0)}
            </p>
            <p className="text-gray-300 text-xs">Pontos Total</p>
          </div>
          <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3 text-center">
            <TrendingUp className="h-5 w-5 text-green-400 mx-auto mb-1" />
            <p className="text-green-400 font-bold">
              R$ {rankedUsers.reduce((sum, u) => sum + u.totalDeposits, 0)}
            </p>
            <p className="text-gray-300 text-xs">Investido</p>
          </div>
        </div>
      </div>

      {/* Current User Position */}
      {user && (
        <div className="p-6 pb-0">
          <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-xl p-4 border border-blue-600/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-400 text-sm font-medium">Sua Posição</p>
                <p className="text-white text-2xl font-bold">
                  #{rankedUsers.find(u => u.id === user.id)?.position || 'N/A'}
                </p>
              </div>
              <div className="text-right">
                <div className={`px-3 py-1 rounded-lg ${getLevelColor(getUserLevel(user.points))}`}>
                  <span className="font-bold text-sm">{getUserLevel(user.points)}</span>
                </div>
                <p className="text-yellow-400 font-bold mt-1">{user.points} pts</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ranking List */}
      <div className="p-6 space-y-3">
        {rankedUsers.length > 0 ? (
          rankedUsers.map((rankedUser) => (
            <div
              key={rankedUser.id}
              className={`backdrop-blur-sm rounded-xl p-4 border transition-all ${getPositionBg(rankedUser.position)} ${
                rankedUser.id === user?.id ? 'ring-2 ring-blue-400' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-12 h-12">
                    {getPositionIcon(rankedUser.position)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className={`font-bold text-lg ${
                        rankedUser.id === user?.id ? 'text-blue-400' : 'text-white'
                      }`}>
                        {rankedUser.username}
                        {rankedUser.id === user?.id && (
                          <span className="text-blue-400 text-sm ml-2">(Você)</span>
                        )}
                      </h3>
                    </div>
                    <div className={`inline-flex px-2 py-1 rounded-lg text-xs font-bold ${getLevelColor(rankedUser.level)}`}>
                      {rankedUser.level}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-yellow-400 font-bold text-xl">{rankedUser.points}</p>
                  <p className="text-gray-400 text-sm">pontos</p>
                  {rankedUser.totalDeposits > 0 && (
                    <p className="text-green-400 text-xs">
                      R$ {rankedUser.totalDeposits} investido
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <Trophy className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">Nenhum jogador no ranking ainda</p>
            <p className="text-gray-400 text-sm">Seja o primeiro a aparecer aqui!</p>
          </div>
        )}

        {/* Ranking Info */}
        <div className="mt-8 bg-gradient-to-r from-yellow-600/20 to-orange-600/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-600/30">
          <h3 className="text-lg font-bold text-white mb-4">🏆 Sistema de Níveis</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex justify-between">
              <span className="text-orange-400">Bronze:</span>
              <span className="text-gray-300">0-199 pts</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Silver:</span>
              <span className="text-gray-300">200-499 pts</span>
            </div>
            <div className="flex justify-between">
              <span className="text-yellow-400">Gold:</span>
              <span className="text-gray-300">500-999 pts</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Platinum:</span>
              <span className="text-gray-300">1000-1999 pts</span>
            </div>
            <div className="flex justify-between">
              <span className="text-cyan-400">Diamond:</span>
              <span className="text-gray-300">2000-4999 pts</span>
            </div>
            <div className="flex justify-between">
              <span className="text-purple-400">VIP:</span>
              <span className="text-gray-300">5000+ pts</span>
            </div>
          </div>
        </div>

        {/* Refresh Button */}
        <div className="text-center">
          <button
            onClick={loadRanking}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Atualizar Ranking
          </button>
        </div>
      </div>
    </div>
  );
};

export default RankingScreen;