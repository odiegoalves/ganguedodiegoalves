import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, MessageCircle, Heart, Share, TrendingUp, Users, Trophy, Camera, Send, X } from 'lucide-react';
import { Screen } from '../MainApp';
import { useAuth } from '../../contexts/AuthContext';

interface FeedScreenProps {
  onNavigate: (screen: Screen) => void;
}

interface FeedPost {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  content: string;
  image?: string;
  likes: number;
  likedBy: string[];
  comments: number;
  time: string;
  type: 'win' | 'tip' | 'analysis' | 'promo' | 'warning' | 'user_post' | 'ai_tip' | 'football_news';
}

const FeedScreen: React.FC<FeedScreenProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [onlineUsers, setOnlineUsers] = useState(2500);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostImage, setNewPostImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Posts iniciais do sistema
  const initialPosts: FeedPost[] = [
    {
      id: '1',
      userId: 'system1',
      username: 'Diego_Alves_Oficial',
      avatar: '👤',
      content: '🔥 DICA QUENTE: Gates of Olympus está pagando muito bem hoje! Quem conseguiu o MAX WIN?',
      likes: 234,
      likedBy: [],
      comments: 45,
      time: '2h',
      type: 'tip'
    },
    {
      id: '2',
      userId: 'system2',
      username: 'GangueWinner',
      avatar: '🏆',
      content: 'Acabei de ganhar R$ 2.500 no Sweet Bonanza! A estratégia da IA funcionou perfeitamente! 💰',
      likes: 189,
      likedBy: [],
      comments: 32,
      time: '4h',
      type: 'win'
    }
  ];

  // Dicas automáticas da IA
  const aiTips = [
    "🤖 IA detectou padrão favorável no Fortune Tiger! Multiplicadores altos nas próximas rodadas!",
    "🎯 Análise da IA: Sweet Bonanza com 89% de chance de bonus nas próximas 10 rodadas!",
    "🔥 ALERTA IA: Gates of Olympus entrando em ciclo de pagamento! Aproveitem!",
    "💡 IA recomenda: Joguem no Dog House agora! Padrão de RTP alto detectado!",
    "⚡ Sistema IA identificou: Fortune Ox com multiplicadores x500+ iminentes!",
    "🎰 IA sugere: Pragmatic Play com ciclos favoráveis nos próximos 15 minutos!",
    "🚀 Algoritmo detectou: Big Bass Bonanza pronto para grandes prêmios!",
    "💰 IA confirma: Fruit Party em modo de distribuição de prêmios!",
    "🎲 Padrão identificado: Starlight Princess com potencial para MAX WIN!",
    "🔮 IA prevê: The Hand of Midas entrando em sequência dourada!"
  ];

  const aiUsernames = [
    "IA_Master_Pro", "BetBot_Expert", "AI_Predictor", "SmartBet_IA", "GamingAI_Pro",
    "BotPredictor", "IA_Analyzer", "SmartGaming", "AI_BetMaster", "TechBet_IA"
  ];

  // Notícias de futebol
  const footballNews = [
    "⚽ BREAKING: Flamengo anuncia contratação de novo atacante para a temporada 2025!",
    "🏆 Palmeiras lidera o Brasileirão com 3 pontos de vantagem sobre o Fluminense!",
    "⚡ Corinthians x São Paulo: Clássico Majestoso promete casa cheia no Morumbi!",
    "🔥 Atlético-MG confirma renovação com técnico até o final de 2025!",
    "📈 Grêmio sobe para 6ª posição após vitória convincente sobre o Bahia!",
    "⭐ Neymar pode retornar ao Santos em 2025, segundo fontes próximas!",
    "🎯 Vasco da Gama anuncia investimento de R$ 50 milhões em reforços!",
    "🏃‍♂️ Botafogo contrata novo preparador físico para melhorar desempenho!",
    "📊 CBF divulga nova tabela do Brasileirão com mudanças importantes!",
    "🥅 Internacional negocia com goleiro da seleção brasileira!"
  ];

  useEffect(() => {
    // Carregar posts do localStorage ou usar posts iniciais
    const savedPosts = localStorage.getItem('feedPosts');
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      setPosts(initialPosts);
      localStorage.setItem('feedPosts', JSON.stringify(initialPosts));
    }

    // Atualizar número de usuários online a cada 3 segundos
    const updateOnlineUsers = () => {
      // Gerar variação realista entre 2000-3500 usuários
      const baseUsers = 2500;
      const variation = Math.floor(Math.random() * 1000) - 500; // -500 a +500
      const newCount = Math.max(2000, Math.min(3500, baseUsers + variation));
      setOnlineUsers(newCount);
    };

    // Primeira atualização imediata
    updateOnlineUsers();

    // Atualizar usuários online a cada 3 segundos
    const onlineUsersInterval = setInterval(updateOnlineUsers, 3000);
    // Criar posts automáticos da IA a cada 30 segundos para demo
    const aiInterval = setInterval(() => {
      createAITipPost();
    }, 300000); // 5 minutos

    // Criar posts de notícias de futebol a cada 45 segundos para demo
    const footballInterval = setInterval(() => {
      createFootballNewsPost();
    }, 300000); // 5 minutos

    // Criar primeiro post da IA após 5 segundos
    const initialAITimeout = setTimeout(() => {
      createAITipPost();
    }, 5000);

    // Criar primeira notícia de futebol após 15 segundos
    const initialFootballTimeout = setTimeout(() => {
      createFootballNewsPost();
    }, 15000);
    
    return () => {
      clearInterval(onlineUsersInterval);
      clearInterval(aiInterval);
      clearInterval(footballInterval);
      clearTimeout(initialAITimeout);
      clearTimeout(initialFootballTimeout);
    };
  }, []);

  const createAITipPost = () => {
    const randomTip = aiTips[Math.floor(Math.random() * aiTips.length)];
    const randomUsername = aiUsernames[Math.floor(Math.random() * aiUsernames.length)];
    
    const aiPost: FeedPost = {
      id: `ai_${Date.now()}`,
      userId: 'ai_system',
      username: randomUsername,
      avatar: '🤖',
      content: randomTip,
      likes: Math.floor(Math.random() * 50) + 10,
      likedBy: [],
      comments: Math.floor(Math.random() * 15) + 2,
      time: 'agora',
      type: 'ai_tip'
    };

    const savedPosts = JSON.parse(localStorage.getItem('feedPosts') || '[]');
    const updatedPosts = [aiPost, ...savedPosts];
    localStorage.setItem('feedPosts', JSON.stringify(updatedPosts));
    setPosts(updatedPosts);
  };

  const createFootballNewsPost = () => {
    const randomNews = footballNews[Math.floor(Math.random() * footballNews.length)];
    
    const footballPost: FeedPost = {
      id: `football_${Date.now()}`,
      userId: 'football_pro',
      username: 'FUTEBOL_PRO',
      avatar: '⚽',
      content: randomNews,
      likes: Math.floor(Math.random() * 100) + 20,
      likedBy: [],
      comments: Math.floor(Math.random() * 25) + 5,
      time: 'agora',
      type: 'football_news'
    };

    const savedPosts = JSON.parse(localStorage.getItem('feedPosts') || '[]');
    const updatedPosts = [footballPost, ...savedPosts];
    localStorage.setItem('feedPosts', JSON.stringify(updatedPosts));
    setPosts(updatedPosts);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setNewPostImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreatePost = () => {
    if (!user || (!newPostContent.trim() && !newPostImage)) return;

    const newPost: FeedPost = {
      id: Date.now().toString(),
      userId: user.id,
      username: user.username,
      avatar: '👤',
      content: newPostContent.trim(),
      image: newPostImage || undefined,
      likes: 0,
      likedBy: [],
      comments: 0,
      time: 'agora',
      type: 'user_post'
    };

    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem('feedPosts', JSON.stringify(updatedPosts));

    // Reset form
    setNewPostContent('');
    setNewPostImage(null);
    setShowCreatePost(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleLike = (postId: string) => {
    if (!user) return;

    const updatedPosts = posts.map(post => {
      if (post.id === postId) {
        const isLiked = post.likedBy.includes(user.id);
        return {
          ...post,
          likes: isLiked ? post.likes - 1 : post.likes + 1,
          likedBy: isLiked 
            ? post.likedBy.filter(id => id !== user.id)
            : [...post.likedBy, user.id]
        };
      }
      return post;
    });

    setPosts(updatedPosts);
    localStorage.setItem('feedPosts', JSON.stringify(updatedPosts));
  };

  const getPostColor = (type: string) => {
    switch (type) {
      case 'tip': return 'border-l-4 border-l-blue-500 bg-blue-500/10';
      case 'win': return 'border-l-4 border-l-green-500 bg-green-500/10';
      case 'analysis': return 'border-l-4 border-l-orange-500 bg-orange-500/10';
      case 'promo': return 'border-l-4 border-l-purple-500 bg-purple-500/10';
      case 'warning': return 'border-l-4 border-l-red-500 bg-red-500/10';
      case 'user_post': return 'border-l-4 border-l-cyan-500 bg-cyan-500/10';
      case 'ai_tip': return 'border-l-4 border-l-purple-600 bg-purple-600/10';
      case 'football_news': return 'border-l-4 border-l-green-600 bg-green-600/10';
      default: return 'border-l-4 border-l-gray-500 bg-gray-500/10';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'tip': return '💡';
      case 'win': return '🎉';
      case 'analysis': return '📊';
      case 'promo': return '🎁';
      case 'warning': return '⚠️';
      case 'user_post': return '📸';
      case 'ai_tip': return '🤖';
      case 'football_news': return '⚽';
      default: return '💬';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900">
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
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <MessageCircle className="h-8 w-8 text-purple-400 mr-2" />
            <h1 className="text-3xl font-bold text-white">Feed da Gangue</h1>
          </div>
          <p className="text-purple-200">Compartilhe seus ganhos e acompanhe dicas da IA</p>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-black/10 backdrop-blur-sm p-4 border-b border-gray-700">
        <div className="flex justify-around text-center">
          <div className="flex items-center">
            <Users className="h-5 w-5 text-blue-400 mr-1" />
            <span className="text-white text-sm font-bold">{(onlineUsers / 1000).toFixed(1)}K</span>
            <span className="text-gray-400 text-xs ml-1">online</span>
          </div>
          <div className="flex items-center">
            <TrendingUp className="h-5 w-5 text-green-400 mr-1" />
            <span className="text-white text-sm font-bold">89%</span>
            <span className="text-gray-400 text-xs ml-1">ganhos</span>
          </div>
          <div className="flex items-center">
            <Trophy className="h-5 w-5 text-yellow-400 mr-1" />
            <span className="text-white text-sm font-bold">{posts.filter(p => p.type === 'win').length}</span>
            <span className="text-gray-400 text-xs ml-1">vitórias</span>
          </div>
        </div>
      </div>

      {/* Create Post Modal */}
      {showCreatePost && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4">
          <div className="bg-gray-900 rounded-xl w-full max-w-md mx-2 sm:mx-0 border border-gray-700 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-gray-700">
              <h3 className="text-base sm:text-lg font-bold text-white">Compartilhar Ganho</h3>
              <button
                onClick={() => setShowCreatePost(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="p-4 space-y-4">
              <textarea
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder="Conte sobre seu ganho! Ex: Acabei de ganhar R$ 500 no Fortune Tiger! 🎉"
                className="w-full h-24 bg-gray-800 text-white rounded-lg border border-gray-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500 focus:outline-none p-3 resize-none"
              />

              <div className="space-y-2">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full flex items-center justify-center bg-gray-800 hover:bg-gray-700 text-white py-3 px-4 rounded-lg border border-gray-600 transition-colors"
                >
                  <Camera className="h-5 w-5 mr-2" />
                  {newPostImage ? 'Trocar Imagem' : 'Adicionar Print do Ganho'}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />

                {newPostImage && (
                  <div className="relative">
                    <img
                      src={newPostImage}
                      alt="Preview"
                      className="w-full h-32 sm:h-48 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => setNewPostImage(null)}
                      className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={handleCreatePost}
                disabled={!newPostContent.trim() && !newPostImage}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:transform-none flex items-center justify-center"
              >
                <Send className="h-5 w-5 mr-2" />
                Publicar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Feed Posts */}
      <div className="p-4 space-y-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className={`bg-black/30 backdrop-blur-sm rounded-xl p-3 sm:p-4 ${getPostColor(post.type)}`}
          >
            {/* Post Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mr-2 sm:mr-3 overflow-hidden flex-shrink-0">
                  {post.userId === user?.id && user?.photo ? (
                    <img
                      src={user.photo}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-sm sm:text-lg">{post.avatar}</span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center space-x-2">
                    <p className="text-white font-bold text-xs sm:text-sm truncate">{post.username}</p>
                    {post.userId === user?.id && (
                      <span className="bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded text-xs font-bold">
                        Você
                      </span>
                    )}
                    {post.type === 'ai_tip' && (
                      <span className="bg-purple-500/20 text-purple-400 px-2 py-1 rounded text-xs font-bold">
                        IA
                      </span>
                    )}
                    {post.type === 'football_news' && (
                      <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-bold">
                        OFICIAL
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 text-xs">{post.time}</p>
                </div>
              </div>
              <span className="text-sm sm:text-lg flex-shrink-0">{getTypeIcon(post.type)}</span>
            </div>

            {/* Post Content */}
            <p className="text-gray-200 text-xs sm:text-sm mb-4 leading-relaxed">{post.content}</p>

            {/* Post Image */}
            {post.image && (
              <div className="mb-4">
                <img
                  src={post.image}
                  alt="Post image"
                  className="w-full max-h-48 sm:max-h-64 object-cover rounded-lg"
                />
              </div>
            )}

            {/* Post Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-gray-700">
              <div className="flex items-center space-x-6">
                <button 
                  onClick={() => handleLike(post.id)}
                  className={`flex items-center transition-colors ${
                    user && post.likedBy.includes(user.id)
                      ? 'text-red-400'
                      : 'text-gray-400 hover:text-red-400'
                  }`}
                >
                  <Heart className={`h-4 w-4 mr-1 ${
                    user && post.likedBy.includes(user.id) ? 'fill-current' : ''
                  }`} />
                  <span className="text-sm">{post.likes}</span>
                </button>
                <button className="flex items-center text-gray-400 hover:text-blue-400 transition-colors">
                  <MessageCircle className="h-4 w-4 mr-1" />
                  <span className="text-sm">{post.comments}</span>
                </button>
                <button className="flex items-center text-gray-400 hover:text-purple-400 transition-colors">
                  <Share className="h-4 w-4 mr-1" />
                  <span className="text-sm">Share</span>
                </button>
              </div>
            </div>
          </div>
        ))}

        {posts.length === 0 && (
          <div className="text-center py-12">
            <MessageCircle className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg mb-2">Nenhum post ainda</p>
            <p className="text-gray-500 text-sm">Seja o primeiro a compartilhar um ganho!</p>
          </div>
        )}

        {/* Load More */}
        <div className="text-center py-6">
          <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
            Carregar Mais Posts
          </button>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-20 sm:bottom-24 right-4 sm:right-6">
        <button
          onClick={() => setShowCreatePost(true)}
          className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
        >
          <Camera className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>
      </div>
    </div>
  );
};

export default FeedScreen;