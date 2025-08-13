import React, { useState } from 'react';
import { Trophy, DollarSign, Users, Gift } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const LoginScreen = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showDemoAccounts, setShowDemoAccounts] = useState(false);
  const { login, register } = useAuth();

  // Carregar último usuário logado se existir
  React.useEffect(() => {
    const lastUsername = localStorage.getItem('lastUsername');
    if (lastUsername && isLogin) {
      setUsername(lastUsername);
    }
  }, [isLogin]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      const success = await login(username, password);
      if (!success) {
        setError('Usuário ou senha incorretos');
      } else {
        // Salvar último usuário logado se "Lembrar de mim" estiver marcado
        if (rememberMe) {
          localStorage.setItem('lastUsername', username);
        } else {
          localStorage.removeItem('lastUsername');
        }
      }
    } else {
      if (username.length < 3) {
        setError('Nome de usuário deve ter pelo menos 3 caracteres');
        return;
      }
      if (!email.includes('@')) {
        setError('Email inválido');
        return;
      }
      if (password.length < 6) {
        setError('Senha deve ter pelo menos 6 caracteres');
        return;
      }

      const success = await register(username, email, password);
      if (!success) {
        setError('Usuário ou email já existe');
      } else {
        // Salvar usuário após registro
        if (rememberMe) {
          localStorage.setItem('lastUsername', username);
        }
      }
    }
  };

  const handleDemoLogin = (demoUsername: string, demoPassword: string) => {
    setUsername(demoUsername);
    setPassword(demoPassword);
    setIsLogin(true);
    setShowDemoAccounts(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm p-6 text-center">
        <div className="flex items-center justify-center mb-2">
          <Trophy className="h-8 w-8 text-yellow-400 mr-2" />
          <h1 className="text-3xl font-bold text-white">Gangue do Diego</h1>
        </div>
        <p className="text-blue-200">Sua plataforma de apostas premium</p>
      </div>

      {/* Features */}
      <div className="px-6 py-8">
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-black/30 backdrop-blur-sm rounded-lg p-4 text-center">
            <DollarSign className="h-8 w-8 text-green-400 mx-auto mb-2" />
            <p className="text-white text-sm font-medium">Bônus Diários</p>
            <p className="text-green-400 text-xs">100 pontos grátis</p>
          </div>
          <div className="bg-black/30 backdrop-blur-sm rounded-lg p-4 text-center">
            <Gift className="h-8 w-8 text-purple-400 mx-auto mb-2" />
            <p className="text-white text-sm font-medium">Raspadinhas</p>
            <p className="text-purple-400 text-xs">1 grátis por dia</p>
          </div>
          <div className="bg-black/30 backdrop-blur-sm rounded-lg p-4 text-center">
            <Users className="h-8 w-8 text-blue-400 mx-auto mb-2" />
            <p className="text-white text-sm font-medium">Ranking</p>
            <p className="text-blue-400 text-xs">Compete & Ganhe</p>
          </div>
          <div className="bg-black/30 backdrop-blur-sm rounded-lg p-4 text-center">
            <Trophy className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
            <p className="text-white text-sm font-medium">Loja VIP</p>
            <p className="text-yellow-400 text-xs">Resgates exclusivos</p>
          </div>
        </div>

        {/* Login Form */}
        <div className="bg-black/30 backdrop-blur-sm rounded-lg p-6">
          <div className="flex mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 text-center rounded-l-lg transition-all ${
                isLogin 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 text-center rounded-r-lg transition-all ${
                !isLogin 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Cadastrar
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Nome de usuário
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Digite seu usuário"
                required
              />
            </div>

            {!isLogin && (
              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Digite seu email"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Senha
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Digite sua senha"
                required
              />
            </div>

            {/* Remember Me Checkbox */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-gray-800 border-gray-600 rounded focus:ring-blue-500 focus:ring-2"
              />
              <label htmlFor="rememberMe" className="ml-2 text-sm text-gray-300">
                Lembrar de mim
              </label>
            </div>

            {error && (
              <div className="bg-red-500/20 border border-red-500 rounded-lg p-3">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              {isLogin ? 'Entrar' : 'Cadastrar'}
            </button>
          </form>

          {/* Demo Accounts */}
          {isLogin && (
            <div className="mt-6">
              <button
                onClick={() => setShowDemoAccounts(!showDemoAccounts)}
                className="w-full bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded-lg text-sm transition-colors"
              >
                {showDemoAccounts ? 'Ocultar' : 'Ver'} Contas Demo
              </button>
              
              {showDemoAccounts && (
                <div className="mt-4 space-y-2">
                  <div className="bg-gray-800 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white font-bold text-sm">DemoUser1</p>
                        <p className="text-gray-400 text-xs">Senha: 123456 | 150 pontos</p>
                      </div>
                      <button
                        onClick={() => handleDemoLogin('DemoUser1', '123456')}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs transition-colors"
                      >
                        Usar
                      </button>
                    </div>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white font-bold text-sm">GangueWinner</p>
                        <p className="text-gray-400 text-xs">Senha: 123456 | 2500 pontos</p>
                      </div>
                      <button
                        onClick={() => handleDemoLogin('GangueWinner', '123456')}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs transition-colors"
                      >
                        Usar
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="text-center mt-6">
          <p className="text-gray-400 text-sm">
            Bem-vindo à melhor experiência em apostas!
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;