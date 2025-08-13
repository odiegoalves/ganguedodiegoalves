import React, { useState } from 'react';
import { ArrowLeft, CreditCard, DollarSign, Gift, CheckCircle, X } from 'lucide-react';
import { Screen } from '../MainApp';
import { useAuth } from '../../contexts/AuthContext';

interface DepositScreenProps {
  onNavigate: (screen: Screen) => void;
}

const DepositScreen: React.FC<DepositScreenProps> = ({ onNavigate }) => {
  const [amount, setAmount] = useState('');
  const [showAffiliatePopup, setShowAffiliatePopup] = useState(false);
  const { addDeposit } = useAuth();

  const bonusOptions = [
    { deposit: 50, bonus: 50, percentage: 100 },
    { deposit: 100, bonus: 150, percentage: 150 },
    { deposit: 200, bonus: 400, percentage: 200 },
    { deposit: 500, bonus: 1250, percentage: 250 }
  ];

  const calculateBonus = (depositAmount: number) => {
    if (depositAmount >= 500) return Math.floor(depositAmount * 2.5);
    if (depositAmount >= 200) return Math.floor(depositAmount * 2);
    if (depositAmount >= 100) return Math.floor(depositAmount * 1.5);
    if (depositAmount >= 50) return Math.floor(depositAmount * 1);
    return Math.floor(depositAmount * 0.5);
  };

  const handleDeposit = () => {
    const depositAmount = parseFloat(amount);
    
    if (isNaN(depositAmount) || depositAmount < 10) {
      alert('Digite um valor válido (mínimo R$ 10,00)');
      return;
    }

    // Abrir pop-up com iframe do link de afiliado
    setShowAffiliatePopup(true);
  };

  const handleDepositConfirmation = () => {
    const depositAmount = parseFloat(amount);
    const bonus = calculateBonus(depositAmount);
    
    // Salvar depósito como pendente (sem adicionar pontos ainda)
    const pendingDeposit = {
      id: Date.now().toString(),
      userId: user?.id,
      amount: depositAmount,
      bonus: bonus,
      date: new Date().toISOString(),
      status: 'pending', // pending, confirmed, rejected
      verified: false
    };

    // Salvar no localStorage como pendente
    const pendingDeposits = JSON.parse(localStorage.getItem('pendingDeposits') || '[]');
    pendingDeposits.push(pendingDeposit);
    localStorage.setItem('pendingDeposits', JSON.stringify(pendingDeposits));

    setShowAffiliatePopup(false);
    alert(`Depósito enviado com sucesso!\n\nValor: R$ ${depositAmount.toFixed(2)}\nBônus pendente: ${bonus} pontos\n\n⏳ Aguardando confirmação da casa de apostas.\nOs pontos serão creditados após a verificação.`);
    onNavigate('home');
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
            <CreditCard className="h-8 w-8 text-green-400 mr-2" />
            <h1 className="text-3xl font-bold text-white">Fazer Depósito</h1>
          </div>
          <p className="text-green-200">Deposite e receba bônus em pontos!</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 space-y-6">
        {/* Amount Input */}
        <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <h3 className="text-xl font-bold text-white mb-4">Valor do Depósito</h3>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <DollarSign className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="10.00"
              min="10"
              step="0.01"
              className="w-full pl-10 pr-4 py-4 bg-gray-800 text-white text-2xl font-bold rounded-lg border border-gray-600 focus:border-green-500 focus:ring-2 focus:ring-green-500 focus:outline-none"
            />
          </div>
          <p className="text-gray-400 text-sm mt-2">Valor mínimo: R$ 10,00</p>
          
          {amount && parseFloat(amount) >= 10 && (
            <div className="mt-4 p-4 bg-green-600/20 rounded-lg border border-green-600/30">
              <div className="flex items-center justify-between">
                <span className="text-white">Bônus que você receberá:</span>
                <span className="text-green-400 font-bold text-xl">
                  +{calculateBonus(parseFloat(amount))} pontos
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Quick Amount Buttons */}
        <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-bold text-white mb-4">Valores Sugeridos</h3>
          <div className="grid grid-cols-2 gap-3">
            {bonusOptions.map((option, index) => (
              <button
                key={index}
                onClick={() => setAmount(option.deposit.toString())}
                className="bg-gradient-to-r from-gray-700 to-gray-600 hover:from-green-600 hover:to-green-700 p-4 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                <div className="text-center">
                  <p className="text-white font-bold text-lg">R$ {option.deposit}</p>
                  <p className="text-green-400 text-sm">+{option.bonus} pontos</p>
                  <p className="text-gray-400 text-xs">Bônus {option.percentage}%</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bonus Information */}
        <div className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-600/30">
          <div className="flex items-center mb-4">
            <Gift className="h-6 w-6 text-yellow-400 mr-2" />
            <h3 className="text-lg font-bold text-white">Bônus por Depósito</h3>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-300">R$ 10 - R$ 49:</span>
              <span className="text-yellow-400 font-bold">+50% em pontos</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">R$ 50 - R$ 99:</span>
              <span className="text-yellow-400 font-bold">+100% em pontos</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">R$ 100 - R$ 199:</span>
              <span className="text-yellow-400 font-bold">+150% em pontos</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">R$ 200 - R$ 499:</span>
              <span className="text-yellow-400 font-bold">+200% em pontos</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">R$ 500+:</span>
              <span className="text-yellow-400 font-bold">+250% em pontos</span>
            </div>
          </div>
        </div>

        {/* Security Info */}
        <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 backdrop-blur-sm rounded-xl p-6 border border-blue-600/30">
          <div className="flex items-center mb-3">
            <CheckCircle className="h-6 w-6 text-blue-400 mr-2" />
            <h3 className="text-lg font-bold text-white">Transação Segura</h3>
          </div>
          <div className="space-y-2 text-sm text-blue-200">
            <p>✓ Processamento via Bravo Bet</p>
            <p>✓ Dados criptografados com SSL</p>
            <p>✓ Bônus creditado automaticamente</p>
            <p>✓ Suporte 24/7 disponível</p>
          </div>
        </div>

        {/* Deposit Button */}
        <button
          onClick={handleDeposit}
          disabled={!amount || parseFloat(amount) < 10}
          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 disabled:transform-none"
        >
          {amount && parseFloat(amount) >= 10 
            ? `Depositar R$ ${parseFloat(amount).toFixed(2)}` 
            : 'Digite um valor válido'
          }
        </button>
      </div>

      {/* Affiliate Pop-up */}
      {showAffiliatePopup && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-xl w-full max-w-4xl h-[80vh] flex flex-col border border-gray-700">
            {/* Pop-up Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-bold text-white">Bravo Bet - Depósito Seguro</h3>
                <p className="text-gray-400 text-sm">Faça login ou cadastre-se para depositar</p>
              </div>
              <button
                onClick={() => setShowAffiliatePopup(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Iframe Container */}
            <div className="flex-1 p-4">
              <iframe
                src="https://affiliates.bravo.bet.br/links/slots/all?accounts=%2A&register=%2A&btag=1866502_l368720"
                className="w-full h-full rounded-lg border border-gray-600"
                title="Bravo Bet - Depósito"
                sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-top-navigation"
              />
            </div>

            {/* Pop-up Footer */}
            <div className="p-4 border-t border-gray-700 bg-gray-800/50">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-400">
                  <p>✓ Ambiente seguro e criptografado</p>
                  <p>✓ Suporte 24/7 disponível</p>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowAffiliatePopup(false)}
                    className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleDepositConfirmation}
                    className="px-6 py-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-lg transition-all"
                  >
                    Confirmar Depósito
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DepositScreen;