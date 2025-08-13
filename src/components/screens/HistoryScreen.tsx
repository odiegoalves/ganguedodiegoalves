import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Gift, Calendar, DollarSign, Star } from 'lucide-react';
import { Screen } from '../MainApp';
import { useAuth } from '../../contexts/AuthContext';

interface HistoryScreenProps {
  onNavigate: (screen: Screen) => void;
}

type HistoryTab = 'deposits' | 'redeems';

interface Deposit {
  id: string;
  userId: string;
  amount: number;
  bonus: number;
  date: string;
  status: 'pending' | 'confirmed' | 'rejected';
  verified: boolean;
  confirmedAt?: string;
}

interface Redeem {
  id: string;
  userId: string;
  itemName: string;
  cost: number;
  date: string;
}

const HistoryScreen: React.FC<HistoryScreenProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<HistoryTab>('deposits');
  const { user } = useAuth();

  // Buscar histórico do localStorage
  const deposits: Deposit[] = JSON.parse(localStorage.getItem('deposits') || '[]')
    .filter((deposit: Deposit) => deposit.userId === user?.id)
    .sort((a: Deposit, b: Deposit) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Buscar depósitos pendentes
  const pendingDeposits: Deposit[] = JSON.parse(localStorage.getItem('pendingDeposits') || '[]')
    .filter((deposit: Deposit) => deposit.userId === user?.id)
    .sort((a: Deposit, b: Deposit) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Combinar depósitos confirmados e pendentes
  const allDeposits = [...deposits, ...pendingDeposits]
    .sort((a: Deposit, b: Deposit) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const redeems: Redeem[] = JSON.parse(localStorage.getItem('redeems') || '[]')
    .filter((redeem: Redeem) => redeem.userId === user?.id)
    .sort((a: Redeem, b: Redeem) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR') + ' às ' + date.toLocaleTimeString('pt-BR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-BR', { 
      style: 'currency', 
      currency: 'BRL' 
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm p-6">
        <div className="flex items-center mb-4">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center text-white hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="h-6 w-6 mr-2" />
            <span>Voltar</span>
          </button>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Calendar className="h-8 w-8 text-blue-400 mr-2" />
            <h1 className="text-3xl font-bold text-white">Meu Histórico</h1>
          </div>
          <p className="text-blue-200">Acompanhe todos os seus depósitos e resgates</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3 text-center">
            <CreditCard className="h-6 w-6 text-green-400 mx-auto mb-2" />
            <p className="text-green-400 font-bold text-xl">
              {formatCurrency(deposits.reduce((sum, d) => sum + d.amount, 0))}
            </p>
            <p className="text-gray-300 text-sm">Total Depositado</p>
          </div>
          <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3 text-center">
            <Gift className="h-6 w-6 text-purple-400 mx-auto mb-2" />
            <p className="text-purple-400 font-bold text-xl">
              {redeems.reduce((sum, r) => sum + r.cost, 0)}
            </p>
            <p className="text-gray-300 text-sm">Pontos Gastos</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-black/10 backdrop-blur-sm border-b border-gray-700">
        <div className="flex">
          <button
            onClick={() => setActiveTab('deposits')}
            className={`flex-1 p-4 text-center transition-all ${
              activeTab === 'deposits'
                ? 'bg-blue-600/30 border-b-2 border-blue-400 text-white'
                : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
            }`}
          >
            <div className="flex items-center justify-center">
              <CreditCard className="h-5 w-5 mr-2" />
              <span className="font-medium">Depósitos ({deposits.length})</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('redeems')}
            className={`flex-1 p-4 text-center transition-all ${
              activeTab === 'redeems'
                ? 'bg-purple-600/30 border-b-2 border-purple-400 text-white'
                : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
            }`}
          >
            <div className="flex items-center justify-center">
              <Gift className="h-5 w-5 mr-2" />
              <span className="font-medium">Resgates ({redeems.length})</span>
            </div>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'deposits' ? (
          <div className="space-y-4">
            {allDeposits.length > 0 ? (
              allDeposits.map((deposit) => (
                <div
                  key={deposit.id}
                  className={`bg-black/30 backdrop-blur-sm rounded-xl p-4 border ${
                    deposit.status === 'pending' ? 'border-yellow-600' : 'border-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        deposit.status === 'pending' 
                          ? 'bg-gradient-to-r from-yellow-600 to-orange-600' 
                          : 'bg-gradient-to-r from-green-600 to-emerald-600'
                      }`}>
                        <DollarSign className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="text-white font-bold">Depósito via PIX</h3>
                          {deposit.status === 'pending' && (
                            <span className="bg-yellow-600/20 text-yellow-400 px-2 py-1 rounded text-xs font-bold">
                              PENDENTE
                            </span>
                          )}
                          {deposit.status === 'confirmed' && (
                            <span className="bg-green-600/20 text-green-400 px-2 py-1 rounded text-xs font-bold">
                              CONFIRMADO
                            </span>
                          )}
                        </div>
                        <p className="text-gray-400 text-sm">
                          {formatDate(deposit.date)}
                        </p>
                        {deposit.status === 'pending' && (
                          <p className="text-yellow-400 text-xs mt-1">
                            ⏳ Aguardando confirmação da casa de apostas
                          </p>
                        )}
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className={`font-bold text-lg ${
                        deposit.status === 'pending' ? 'text-yellow-400' : 'text-green-400'
                      }`}>
                        {formatCurrency(deposit.amount)}
                      </p>
                      <p className={`text-sm ${
                        deposit.status === 'pending' ? 'text-orange-400' : 'text-yellow-400'
                      }`}>
                        {deposit.status === 'pending' ? 'Pendente: ' : '+'}
                        {deposit.bonus} pontos
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <CreditCard className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 text-lg mb-2">Nenhum depósito encontrado</p>
                <p className="text-gray-500 text-sm mb-6">
                  Faça seu primeiro depósito para começar a apostar!
                </p>
                <button
                  onClick={() => onNavigate('deposit')}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
                >
                  Fazer Depósito
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {redeems.length > 0 ? (
              redeems.map((redeem) => (
                <div
                  key={redeem.id}
                  className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-gray-700"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                        <Gift className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-white font-bold">{redeem.itemName}</h3>
                        <p className="text-gray-400 text-sm">
                          {formatDate(redeem.date)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 mr-1" />
                        <p className="text-yellow-400 font-bold">
                          -{redeem.cost} pontos
                        </p>
                      </div>
                      <p className="text-green-400 text-sm">Resgatado</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <Gift className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 text-lg mb-2">Nenhum resgate encontrado</p>
                <p className="text-gray-500 text-sm mb-6">
                  Acumule pontos e resgate prêmios incríveis na Loja VIP!
                </p>
                <button
                  onClick={() => onNavigate('vipstore')}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
                >
                  Ir para Loja VIP
                </button>
              </div>
            )}
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mt-8">
          <button
            onClick={() => onNavigate('deposit')}
            className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 backdrop-blur-sm rounded-xl p-4 border border-green-600/30 hover:bg-green-600/30 transition-all text-left"
          >
            <CreditCard className="h-6 w-6 text-green-400 mb-2" />
            <p className="text-white font-bold">Fazer Depósito</p>
            <p className="text-gray-400 text-sm">Adicione saldo e ganhe bônus</p>
          </button>
          
          <button
            onClick={() => onNavigate('vipstore')}
            className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-xl p-4 border border-purple-600/30 hover:bg-purple-600/30 transition-all text-left"
          >
            <Gift className="h-6 w-6 text-purple-400 mb-2" />
            <p className="text-white font-bold">Loja VIP</p>
            <p className="text-gray-400 text-sm">Resgatar prêmios exclusivos</p>
          </button>
        </div>

        {/* Summary Card */}
        {(deposits.length > 0 || redeems.length > 0) && (
          <div className="mt-8 bg-gradient-to-r from-yellow-600/20 to-orange-600/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-600/30">
            <h3 className="text-lg font-bold text-white mb-4">📊 Resumo da Conta</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-300 text-sm">Total Investido</p>
                <p className="text-green-400 font-bold text-xl">
                  {formatCurrency(deposits.reduce((sum, d) => sum + d.amount, 0))}
                </p>
              </div>
              <div>
                <p className="text-gray-300 text-sm">Pontos Bônus Ganhos</p>
                <p className="text-yellow-400 font-bold text-xl">
                  {deposits.reduce((sum, d) => sum + d.bonus, 0)}
                </p>
              </div>
              <div>
                <p className="text-gray-300 text-sm">Pontos Utilizados</p>
                <p className="text-purple-400 font-bold text-xl">
                  {redeems.reduce((sum, r) => sum + r.cost, 0)}
                </p>
              </div>
              <div>
                <p className="text-gray-300 text-sm">Saldo Atual</p>
                <p className="text-blue-400 font-bold text-xl">
                  {user?.points || 0}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryScreen;