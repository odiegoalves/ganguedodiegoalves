import React, { useState } from 'react';
import { ArrowLeft, Trophy, Brain, MessageCircle, Target, Calendar, TrendingUp } from 'lucide-react';
import { Screen } from '../MainApp';

interface BrazilianFootballScreenProps {
  onNavigate: (screen: Screen) => void;
}

interface Match {
  id: number;
  homeTeam: string;
  awayTeam: string;
  homeOdds: number;
  drawOdds: number;
  awayOdds: number;
  date: string;
  time: string;
  championship: string;
  status: 'upcoming' | 'live' | 'finished';
}

const BrazilianFootballScreen: React.FC<BrazilianFootballScreenProps> = ({ onNavigate }) => {
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);

  const matches: Match[] = [
    {
      id: 1,
      homeTeam: 'Flamengo',
      awayTeam: 'Palmeiras',
      homeOdds: 2.50,
      drawOdds: 3.20,
      awayOdds: 2.80,
      date: '2025-01-25',
      time: '16:00',
      championship: 'Brasileirão',
      status: 'upcoming'
    },
    {
      id: 2,
      homeTeam: 'Corinthians',
      awayTeam: 'São Paulo',
      homeOdds: 2.15,
      drawOdds: 3.40,
      awayOdds: 3.20,
      date: '2025-01-25',
      time: '18:30',
      championship: 'Brasileirão',
      status: 'upcoming'
    },
    {
      id: 3,
      homeTeam: 'Atlético-MG',
      awayTeam: 'Grêmio',
      homeOdds: 1.95,
      drawOdds: 3.60,
      awayOdds: 3.80,
      date: '2025-01-26',
      time: '11:00',
      championship: 'Brasileirão',
      status: 'upcoming'
    },
    {
      id: 4,
      homeTeam: 'Santos',
      awayTeam: 'Vasco',
      homeOdds: 2.20,
      drawOdds: 3.10,
      awayOdds: 3.40,
      date: '2025-01-26',
      time: '16:00',
      championship: 'Brasileirão',
      status: 'live'
    },
    {
      id: 5,
      homeTeam: 'Botafogo',
      awayTeam: 'Fluminense',
      homeOdds: 2.60,
      drawOdds: 3.00,
      awayOdds: 2.70,
      date: '2025-01-26',
      time: '20:00',
      championship: 'Brasileirão',
      status: 'upcoming'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'live':
        return <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-bold animate-pulse">AO VIVO</span>;
      case 'upcoming':
        return <span className="bg-blue-500 text-white px-2 py-1 rounded text-xs font-bold">PRÓXIMO</span>;
      case 'finished':
        return <span className="bg-gray-500 text-white px-2 py-1 rounded text-xs font-bold">FINALIZADO</span>;
      default:
        return null;
    }
  };

  const getBestOdds = (match: Match) => {
    const odds = [
      { type: 'Casa', value: match.homeOdds },
      { type: 'Empate', value: match.drawOdds },
      { type: 'Fora', value: match.awayOdds }
    ];
    return odds.reduce((best, current) => current.value > best.value ? current : best);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-blue-900">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm p-6">
        <div className="flex items-center mb-4">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center text-white hover:text-green-400 transition-colors"
          >
            <ArrowLeft className="h-6 w-6 mr-2" />
            <span>Voltar</span>
          </button>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Trophy className="h-8 w-8 text-green-400 mr-2" />
            <h1 className="text-3xl font-bold text-white">Futebol Brasileiro</h1>
          </div>
          <p className="text-green-200">Odds atualizadas em tempo real</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3 text-center">
            <Calendar className="h-5 w-5 text-blue-400 mx-auto mb-1" />
            <p className="text-blue-400 font-bold text-sm">5</p>
            <p className="text-gray-300 text-xs">Jogos Hoje</p>
          </div>
          <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3 text-center">
            <Target className="h-5 w-5 text-red-400 mx-auto mb-1" />
            <p className="text-red-400 font-bold text-sm">1</p>
            <p className="text-gray-300 text-xs">Ao Vivo</p>
          </div>
          <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3 text-center">
            <TrendingUp className="h-5 w-5 text-yellow-400 mx-auto mb-1" />
            <p className="text-yellow-400 font-bold text-sm">87%</p>
            <p className="text-gray-300 text-xs">Acertos IA</p>
          </div>
        </div>
      </div>

      {/* Matches List */}
      <div className="p-6 space-y-4">
        {matches.map((match) => {
          const bestOdd = getBestOdds(match);
          return (
            <div
              key={match.id}
              className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-gray-700 hover:border-gray-600 transition-all"
            >
              {/* Match Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-gray-400 text-sm">{match.championship}</span>
                  {getStatusBadge(match.status)}
                </div>
                <div className="flex items-center space-x-1 bg-yellow-600/20 rounded-lg px-2 py-1">
                  <TrendingUp className="h-4 w-4 text-yellow-400" />
                  <span className="text-yellow-400 font-bold text-xs">
                    Melhor: {bestOdd.type} ({bestOdd.value.toFixed(2)})
                  </span>
                </div>
              </div>

              {/* Teams and Time */}
              <div className="flex items-center justify-between mb-4">
                <div className="text-center flex-1">
                  <p className="text-white font-bold text-lg">{match.homeTeam}</p>
                </div>
                <div className="px-4 text-center">
                  <p className="text-gray-400 text-sm">{match.date}</p>
                  <p className="text-white font-bold">{match.time}</p>
                </div>
                <div className="text-center flex-1">
                  <p className="text-white font-bold text-lg">{match.awayTeam}</p>
                </div>
              </div>

              {/* Odds */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="bg-gray-800 rounded-lg p-3 text-center hover:bg-gray-700 transition-colors cursor-pointer">
                  <p className="text-gray-400 text-xs">Casa</p>
                  <p className="text-white font-bold text-lg">{match.homeOdds.toFixed(2)}</p>
                </div>
                <div className="bg-gray-800 rounded-lg p-3 text-center hover:bg-gray-700 transition-colors cursor-pointer">
                  <p className="text-gray-400 text-xs">Empate</p>
                  <p className="text-white font-bold text-lg">{match.drawOdds.toFixed(2)}</p>
                </div>
                <div className="bg-gray-800 rounded-lg p-3 text-center hover:bg-gray-700 transition-colors cursor-pointer">
                  <p className="text-gray-400 text-xs">Fora</p>
                  <p className="text-white font-bold text-lg">{match.awayOdds.toFixed(2)}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-3 gap-2">
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors flex items-center justify-center">
                  <Brain className="h-4 w-4 mr-1" />
                  Analisar IA
                </button>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors flex items-center justify-center">
                  <MessageCircle className="h-4 w-4 mr-1" />
                  Discutir
                </button>
                <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors flex items-center justify-center">
                  <Target className="h-4 w-4 mr-1" />
                  Apostar
                </button>
              </div>
            </div>
          );
        })}

        {/* AI Analysis Section */}
        <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-sm rounded-xl p-6 border border-purple-600/30 mt-6">
          <div className="flex items-center mb-4">
            <Brain className="h-6 w-6 text-purple-400 mr-2" />
            <h3 className="text-lg font-bold text-white">Análise da IA - Destaque do Dia</h3>
          </div>
          
          <div className="bg-black/30 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-white font-bold">Flamengo vs Palmeiras</h4>
              <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-bold">
                88% Confiança
              </span>
            </div>
            <p className="text-gray-300 text-sm mb-3">
              🤖 A IA recomenda apostar no <strong>Empate (3.20)</strong> com base em:
            </p>
            <ul className="text-purple-300 text-sm space-y-1">
              <li>• Últimos 5 confrontos: 3 empates</li>
              <li>• Ambos com alta média de gols</li>
              <li>• Flamengo com desfalques importantes</li>
              <li>• Palmeiras jogando fora de casa</li>
            </ul>
            <div className="mt-4 pt-3 border-t border-gray-600">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Valor sugerido:</span>
                <span className="text-green-400 font-bold">R$ 50,00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Retorno potencial:</span>
                <span className="text-green-400 font-bold">R$ 160,00</span>
              </div>
            </div>
          </div>
        </div>

        {/* Championship Standings Preview */}
        <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white">Classificação Brasileirão</h3>
            <button
              onClick={() => onNavigate('teams')}
              className="text-blue-400 hover:text-blue-300 text-sm"
            >
              Ver análise completa →
            </button>
          </div>
          
          <div className="space-y-2">
            {[
              { pos: 1, team: 'Palmeiras', pts: 45 },
              { pos: 2, team: 'Flamengo', pts: 43 },
              { pos: 3, team: 'Atlético-MG', pts: 38 },
              { pos: 4, team: 'Corinthians', pts: 36 }
            ].map((team) => (
              <div key={team.pos} className="flex items-center justify-between py-2 border-b border-gray-700 last:border-b-0">
                <div className="flex items-center">
                  <span className="w-6 h-6 bg-blue-600 rounded-full text-white text-xs flex items-center justify-center mr-3">
                    {team.pos}
                  </span>
                  <span className="text-white font-medium">{team.team}</span>
                </div>
                <span className="text-blue-400 font-bold">{team.pts} pts</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrazilianFootballScreen;