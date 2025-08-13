import React, { useState } from 'react';
import { ArrowLeft, BarChart3, Target, TrendingUp, TrendingDown, Shield } from 'lucide-react';
import { Screen } from '../MainApp';

interface TeamsAnalysisScreenProps {
  onNavigate: (screen: Screen) => void;
}

interface Team {
  id: number;
  name: string;
  shield: string;
  position: number;
  points: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  form: string[];
  homeWinPercentage: number;
  drawPercentage: number;
  awayWinPercentage: number;
}

const TeamsAnalysisScreen: React.FC<TeamsAnalysisScreenProps> = ({ onNavigate }) => {
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);

  const teams: Team[] = [
    {
      id: 1,
      name: 'Palmeiras',
      shield: '🟢',
      position: 1,
      points: 45,
      wins: 14,
      draws: 3,
      losses: 1,
      goalsFor: 35,
      goalsAgainst: 12,
      form: ['V', 'V', 'E', 'V', 'V'],
      homeWinPercentage: 78,
      drawPercentage: 15,
      awayWinPercentage: 7
    },
    {
      id: 2,
      name: 'Flamengo',
      shield: '🔴',
      position: 2,
      points: 43,
      wins: 13,
      draws: 4,
      losses: 1,
      goalsFor: 42,
      goalsAgainst: 18,
      form: ['V', 'V', 'D', 'V', 'E'],
      homeWinPercentage: 65,
      drawPercentage: 25,
      awayWinPercentage: 10
    },
    {
      id: 3,
      name: 'Atlético-MG',
      shield: '⚫',
      position: 3,
      points: 38,
      wins: 11,
      draws: 5,
      losses: 2,
      goalsFor: 28,
      goalsAgainst: 15,
      form: ['V', 'E', 'V', 'V', 'D'],
      homeWinPercentage: 55,
      drawPercentage: 30,
      awayWinPercentage: 15
    },
    {
      id: 4,
      name: 'Corinthians',
      shield: '⚪',
      position: 4,
      points: 36,
      wins: 10,
      draws: 6,
      losses: 2,
      goalsFor: 25,
      goalsAgainst: 16,
      form: ['E', 'V', 'E', 'V', 'V'],
      homeWinPercentage: 50,
      drawPercentage: 35,
      awayWinPercentage: 15
    },
    {
      id: 5,
      name: 'São Paulo',
      shield: '🔴',
      position: 5,
      points: 34,
      wins: 10,
      draws: 4,
      losses: 4,
      goalsFor: 30,
      goalsAgainst: 20,
      form: ['V', 'D', 'V', 'E', 'V'],
      homeWinPercentage: 52,
      drawPercentage: 28,
      awayWinPercentage: 20
    },
    {
      id: 6,
      name: 'Grêmio',
      shield: '🔵',
      position: 6,
      points: 32,
      wins: 9,
      draws: 5,
      losses: 4,
      goalsFor: 26,
      goalsAgainst: 19,
      form: ['D', 'E', 'V', 'V', 'E'],
      homeWinPercentage: 48,
      drawPercentage: 32,
      awayWinPercentage: 20
    },
    {
      id: 7,
      name: 'Santos',
      shield: '⚪',
      position: 7,
      points: 30,
      wins: 8,
      draws: 6,
      losses: 4,
      goalsFor: 22,
      goalsAgainst: 18,
      form: ['E', 'V', 'D', 'E', 'V'],
      homeWinPercentage: 42,
      drawPercentage: 35,
      awayWinPercentage: 23
    },
    {
      id: 8,
      name: 'Vasco',
      shield: '⚫',
      position: 8,
      points: 28,
      wins: 7,
      draws: 7,
      losses: 4,
      goalsFor: 24,
      goalsAgainst: 22,
      form: ['E', 'D', 'V', 'E', 'E'],
      homeWinPercentage: 38,
      drawPercentage: 40,
      awayWinPercentage: 22
    }
  ];

  const getFormColor = (result: string) => {
    switch (result) {
      case 'V': return 'bg-green-500 text-white';
      case 'E': return 'bg-yellow-500 text-white';
      case 'D': return 'bg-red-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getFormText = (result: string) => {
    switch (result) {
      case 'V': return 'Vitória';
      case 'E': return 'Empate';
      case 'D': return 'Derrota';
      default: return 'N/A';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm p-6">
        <div className="flex items-center mb-4">
          <button
            onClick={() => setSelectedTeam(null)}
            className="flex items-center text-white hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="h-6 w-6 mr-2" />
            <span>{selectedTeam ? 'Voltar para Lista' : 'Voltar'}</span>
          </button>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <BarChart3 className="h-8 w-8 text-blue-400 mr-2" />
            <h1 className="text-3xl font-bold text-white">
              {selectedTeam ? `Análise - ${selectedTeam.name}` : 'Análise de Times'}
            </h1>
          </div>
          <p className="text-blue-200">
            {selectedTeam ? 'Estatísticas detalhadas e probabilidades' : 'Estatísticas completas do Brasileirão Série A'}
          </p>
        </div>
      </div>

      {selectedTeam ? (
        /* Team Detail View */
        <div className="p-6 space-y-6">
          {/* Team Header */}
          <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <div className="text-6xl mr-4">{selectedTeam.shield}</div>
                <div>
                  <h2 className="text-3xl font-bold text-white">{selectedTeam.name}</h2>
                  <p className="text-gray-400">#{selectedTeam.position}º colocado</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-blue-400 text-3xl font-bold">{selectedTeam.points}</p>
                <p className="text-gray-400">pontos</p>
              </div>
            </div>

            {/* Form */}
            <div className="flex items-center space-x-2">
              <span className="text-gray-400">Últimos 5 jogos:</span>
              {selectedTeam.form.map((result, index) => (
                <div
                  key={index}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${getFormColor(result)}`}
                  title={getFormText(result)}
                >
                  {result}
                </div>
              ))}
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
              <h3 className="text-white font-bold mb-3">Campanha</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Vitórias:</span>
                  <span className="text-green-400 font-bold">{selectedTeam.wins}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Empates:</span>
                  <span className="text-yellow-400 font-bold">{selectedTeam.draws}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Derrotas:</span>
                  <span className="text-red-400 font-bold">{selectedTeam.losses}</span>
                </div>
              </div>
            </div>

            <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
              <h3 className="text-white font-bold mb-3">Gols</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Marcados:</span>
                  <span className="text-green-400 font-bold">{selectedTeam.goalsFor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Sofridos:</span>
                  <span className="text-red-400 font-bold">{selectedTeam.goalsAgainst}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Saldo:</span>
                  <span className={`font-bold ${selectedTeam.goalsFor - selectedTeam.goalsAgainst > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {selectedTeam.goalsFor - selectedTeam.goalsAgainst > 0 ? '+' : ''}{selectedTeam.goalsFor - selectedTeam.goalsAgainst}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Win Probability Chart */}
          <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <div className="flex items-center mb-4">
              <Target className="h-6 w-6 text-purple-400 mr-2" />
              <h3 className="text-lg font-bold text-white">Probabilidades de Resultado</h3>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-300">Vitória</span>
                  <span className="text-green-400 font-bold">{selectedTeam.homeWinPercentage}%</span>
                </div>
                <div className="bg-gray-700 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${selectedTeam.homeWinPercentage}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-300">Empate</span>
                  <span className="text-yellow-400 font-bold">{selectedTeam.drawPercentage}%</span>
                </div>
                <div className="bg-gray-700 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-yellow-500 to-yellow-600 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${selectedTeam.drawPercentage}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-300">Derrota</span>
                  <span className="text-red-400 font-bold">{selectedTeam.awayWinPercentage}%</span>
                </div>
                <div className="bg-gray-700 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-red-500 to-red-600 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${selectedTeam.awayWinPercentage}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Indicators */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 text-center border border-gray-700">
              <TrendingUp className="h-8 w-8 text-green-400 mx-auto mb-2" />
              <p className="text-green-400 text-2xl font-bold">{(selectedTeam.goalsFor / (selectedTeam.wins + selectedTeam.draws + selectedTeam.losses)).toFixed(1)}</p>
              <p className="text-gray-400 text-sm">Média de Gols</p>
            </div>
            <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 text-center border border-gray-700">
              <Shield className="h-8 w-8 text-blue-400 mx-auto mb-2" />
              <p className="text-blue-400 text-2xl font-bold">{(selectedTeam.goalsAgainst / (selectedTeam.wins + selectedTeam.draws + selectedTeam.losses)).toFixed(1)}</p>
              <p className="text-gray-400 text-sm">Gols Sofridos/Jogo</p>
            </div>
            <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 text-center border border-gray-700">
              <Target className="h-8 w-8 text-purple-400 mx-auto mb-2" />
              <p className="text-purple-400 text-2xl font-bold">{((selectedTeam.points / ((selectedTeam.wins + selectedTeam.draws + selectedTeam.losses) * 3)) * 100).toFixed(0)}%</p>
              <p className="text-gray-400 text-sm">Aproveitamento</p>
            </div>
          </div>

          {/* Next Match Prediction */}
          <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-xl p-6 border border-purple-600/30">
            <div className="flex items-center mb-4">
              <BarChart3 className="h-6 w-6 text-purple-400 mr-2" />
              <h3 className="text-lg font-bold text-white">Próximo Jogo - Previsão IA</h3>
            </div>
            <div className="bg-black/30 rounded-lg p-4">
              <p className="text-white font-bold mb-2">{selectedTeam.name} vs Adversário</p>
              <p className="text-purple-300 text-sm mb-3">
                🤖 Com base no desempenho atual, a IA prevê:
              </p>
              <div className="grid grid-cols-3 gap-2 text-sm">
                <div className="bg-green-600/20 rounded-lg p-2 text-center">
                  <p className="text-green-400 font-bold">{selectedTeam.homeWinPercentage}%</p>
                  <p className="text-gray-300">Vitória</p>
                </div>
                <div className="bg-yellow-600/20 rounded-lg p-2 text-center">
                  <p className="text-yellow-400 font-bold">{selectedTeam.drawPercentage}%</p>
                  <p className="text-gray-300">Empate</p>
                </div>
                <div className="bg-red-600/20 rounded-lg p-2 text-center">
                  <p className="text-red-400 font-bold">{selectedTeam.awayWinPercentage}%</p>
                  <p className="text-gray-300">Derrota</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Teams List View */
        <div className="p-6">
          <div className="grid gap-3">
            {teams.map((team) => (
              <button
                key={team.id}
                onClick={() => setSelectedTeam(team)}
                className="bg-black/30 backdrop-blur-sm rounded-xl p-4 hover:bg-black/40 transition-all border border-gray-700 hover:border-gray-600 text-left"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">{team.shield}</div>
                    <div>
                      <h3 className="text-white font-bold text-lg">{team.name}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-gray-400 text-sm">#{team.position}</span>
                        <div className="flex space-x-1">
                          {team.form.slice(-3).map((result, index) => (
                            <div
                              key={index}
                              className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${getFormColor(result)}`}
                            >
                              {result}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-blue-400 font-bold text-xl">{team.points}</p>
                    <p className="text-gray-400 text-sm">pts</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {!selectedTeam && (
        <div className="p-6">
          <button
            onClick={() => onNavigate('home')}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Voltar ao Início
          </button>
        </div>
      )}
    </div>
  );
};

export default TeamsAnalysisScreen;