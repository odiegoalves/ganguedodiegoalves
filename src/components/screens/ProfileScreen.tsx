import React from 'react';
import { ArrowLeft, User, LogOut, Trophy, Star, Gift, History, Camera, Edit } from 'lucide-react';
import { Screen } from '../MainApp';
import { useAuth } from '../../contexts/AuthContext';

interface ProfileScreenProps {
  onNavigate: (screen: Screen) => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ onNavigate }) => {
  const { user, logout, updateUserPhoto } = useAuth();
  const [showPhotoOptions, setShowPhotoOptions] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const photoUrl = e.target?.result as string;
        updateUserPhoto(photoUrl);
        setShowPhotoOptions(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    updateUserPhoto(null);
    setShowPhotoOptions(false);
  };

  const handleLogout = () => {
    if (window.confirm('Tem certeza que deseja sair?')) {
      // Manter o último usuário salvo para facilitar próximo login
      const lastUsername = localStorage.getItem('lastUsername');
      logout();
      // Restaurar o último usuário se existir
      if (lastUsername) {
        localStorage.setItem('lastUsername', lastUsername);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center text-white hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="h-6 w-6 mr-2" />
            <span>Voltar</span>
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center text-red-400 hover:text-red-300 transition-colors"
          >
            <LogOut className="h-5 w-5 mr-1" />
            <span>Sair</span>
          </button>
        </div>

        <div className="text-center">
          <div className="relative mx-auto mb-4">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center overflow-hidden">
              {user?.photo ? (
                <img
                  src={user.photo}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="h-10 w-10 text-white" />
              )}
            </div>
            <button
              onClick={() => setShowPhotoOptions(true)}
              className="absolute -bottom-1 -right-1 w-8 h-8 bg-purple-600 hover:bg-purple-700 rounded-full flex items-center justify-center text-white transition-colors"
            >
              <Camera className="h-4 w-4" />
            </button>
          </div>
          <h1 className="text-2xl font-bold text-white">{user?.username}</h1>
          <p className="text-blue-200">{user?.email}</p>
        </div>
      </div>

      {/* Profile Stats */}
      <div className="p-6">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 text-center">
            <Star className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
            <p className="text-yellow-400 text-2xl font-bold">{user?.points}</p>
            <p className="text-gray-300 text-sm">Pontos Totais</p>
          </div>
          <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 text-center">
            <Trophy className="h-8 w-8 text-orange-400 mx-auto mb-2" />
            <p className="text-orange-400 text-2xl font-bold">#{user?.rank || 'N/A'}</p>
            <p className="text-gray-300 text-sm">Posição</p>
          </div>
        </div>

        <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-bold text-lg">Depósitos Totais</p>
              <p className="text-gray-400 text-sm">Valor confirmado na plataforma</p>
            </div>
            <p className="text-green-400 text-2xl font-bold">R$ {user?.totalDeposits || 0}</p>
          </div>
          
          {/* Mostrar depósitos pendentes se houver */}
          {(() => {
            const pendingDeposits = JSON.parse(localStorage.getItem('pendingDeposits') || '[]')
              .filter((d: any) => d.userId === user?.id);
            const pendingAmount = pendingDeposits.reduce((sum: number, d: any) => sum + d.amount, 0);
            
            if (pendingAmount > 0) {
              return (
                <div className="mt-3 pt-3 border-t border-gray-700">
                  <div className="flex items-center justify-between">
                    <p className="text-yellow-400 text-sm">Depósitos Pendentes:</p>
                    <p className="text-yellow-400 font-bold">R$ {pendingAmount}</p>
                  </div>
                  <p className="text-gray-500 text-xs mt-1">
                    ⏳ Aguardando confirmação da casa de apostas
                  </p>
                </div>
              );
            }
            return null;
          })()}
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <button
            onClick={() => onNavigate('history')}
            className="w-full bg-black/30 backdrop-blur-sm rounded-xl p-4 hover:bg-black/40 transition-all border border-gray-700 hover:border-gray-600 text-left"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <History className="h-6 w-6 text-blue-400 mr-3" />
                <div>
                  <p className="text-white font-bold">Meu Histórico</p>
                  <p className="text-gray-400 text-sm">Ver depósitos e resgates</p>
                </div>
              </div>
              <ArrowLeft className="h-5 w-5 text-gray-400 rotate-180" />
            </div>
          </button>

          <button
            onClick={() => onNavigate('vipstore')}
            className="w-full bg-black/30 backdrop-blur-sm rounded-xl p-4 hover:bg-black/40 transition-all border border-gray-700 hover:border-gray-600 text-left"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Gift className="h-6 w-6 text-purple-400 mr-3" />
                <div>
                  <p className="text-white font-bold">Loja VIP</p>
                  <p className="text-gray-400 text-sm">Resgatar prêmios e vantagens</p>
                </div>
              </div>
              <ArrowLeft className="h-5 w-5 text-gray-400 rotate-180" />
            </div>
          </button>

          <button
            onClick={() => onNavigate('ranking')}
            className="w-full bg-black/30 backdrop-blur-sm rounded-xl p-4 hover:bg-black/40 transition-all border border-gray-700 hover:border-gray-600 text-left"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Trophy className="h-6 w-6 text-yellow-400 mr-3" />
                <div>
                  <p className="text-white font-bold">Ranking da Gangue</p>
                  <p className="text-gray-400 text-sm">Ver posições e competir</p>
                </div>
              </div>
              <ArrowLeft className="h-5 w-5 text-gray-400 rotate-180" />
            </div>
          </button>
        </div>

        {/* Account Level */}
        <div className="mt-8 bg-gradient-to-r from-yellow-600/20 to-orange-600/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-600/30">
          <h3 className="text-lg font-bold text-white mb-3">Status da Conta</h3>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-yellow-400 font-bold">
                {user && user.points > 1000 ? 'VIP' : user && user.points > 500 ? 'Gold' : 'Bronze'}
              </p>
              <p className="text-gray-300 text-sm">Nível atual</p>
            </div>
            <div className="text-right">
              <p className="text-white font-bold">{user?.points}/1000</p>
              <p className="text-gray-400 text-xs">Próximo nível</p>
            </div>
          </div>
          <div className="bg-gray-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min((user?.points || 0) / 1000 * 100, 100)}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Photo Options Modal */}
      {showPhotoOptions && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-xl w-full max-w-sm border border-gray-700">
            <div className="p-4 border-b border-gray-700">
              <h3 className="text-lg font-bold text-white text-center">Foto do Perfil</h3>
            </div>
            
            <div className="p-4 space-y-3">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg transition-colors"
              >
                <Camera className="h-5 w-5 mr-2" />
                {user?.photo ? 'Alterar Foto' : 'Adicionar Foto'}
              </button>
              
              {user?.photo && (
                <button
                  onClick={removePhoto}
                  className="w-full flex items-center justify-center bg-red-600 hover:bg-red-700 text-white py-3 px-4 rounded-lg transition-colors"
                >
                  <User className="h-5 w-5 mr-2" />
                  Remover Foto
                </button>
              )}
              
              <button
                onClick={() => setShowPhotoOptions(false)}
                className="w-full bg-gray-700 hover:bg-gray-600 text-white py-3 px-4 rounded-lg transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handlePhotoUpload}
        className="hidden"
      />
    </div>
  );
};

export default ProfileScreen;