import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  username: string;
  email: string;
  photo?: string | null;
  points: number;
  totalDeposits: number;
  rank: number;
  dailyScratched: boolean;
  lastScratched?: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  register: (username: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUserPoints: (points: number) => void;
  updateUserPhoto: (photo: string | null) => void;
  addDeposit: (amount: number, bonus: number) => void;
  confirmDeposit: (depositId: string) => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Inicializar dados padrão se não existirem
  const initializeDefaultData = () => {
    // Verificar se já existem usuários salvos
    const existingUsers = localStorage.getItem('users');
    if (!existingUsers) {
      // Criar alguns usuários de exemplo para demonstração
      const defaultUsers = [
        {
          id: 'demo1',
          username: 'DemoUser1',
          email: 'demo1@gangue.com',
          password: '123456',
          points: 150,
          totalDeposits: 0,
          rank: 1,
          dailyScratched: false,
          photo: null
        },
        {
          id: 'demo2',
          username: 'GangueWinner',
          email: 'winner@gangue.com',
          password: '123456',
          points: 2500,
          totalDeposits: 500,
          rank: 2,
          dailyScratched: true,
          photo: null
        }
      ];
      localStorage.setItem('users', JSON.stringify(defaultUsers));
    }
  };

  useEffect(() => {
    // Inicializar dados padrão
    initializeDefaultData();
    
    // Simular carregamento de usuário do localStorage
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        // Verificar se o usuário ainda existe no banco de dados
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userExists = users.find((u: any) => u.id === userData.id);
        
        if (userExists) {
          // Sincronizar dados do usuário com o banco
          const syncedUserData = {
            ...userData,
            points: userExists.points,
            totalDeposits: userExists.totalDeposits,
            photo: userExists.photo,
            rank: userExists.rank
          };
          
          // Verificar se já passou um dia desde a última raspadinha
          const today = new Date().toDateString();
          const lastScratched = syncedUserData.lastScratched;
          if (lastScratched !== today) {
            syncedUserData.dailyScratched = false;
            // Atualizar no banco de dados também
            const userIndex = users.findIndex((u: any) => u.id === userData.id);
            if (userIndex !== -1) {
              users[userIndex].dailyScratched = false;
              localStorage.setItem('users', JSON.stringify(users));
            }
          }
          
          setUser(syncedUserData);
          localStorage.setItem('currentUser', JSON.stringify(syncedUserData));
        } else {
          // Usuário não existe mais, fazer logout
          localStorage.removeItem('currentUser');
        }
      } catch (error) {
        console.error('Erro ao carregar dados do usuário:', error);
        localStorage.removeItem('currentUser');
      }
    }
    setLoading(false);
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    // Simular API de login
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.username === username && u.password === password);
    
    if (user) {
      const userData = {
        id: user.id,
        username: user.username,
        email: user.email,
        points: user.points || 100,
        totalDeposits: user.totalDeposits || 0,
        photo: user.photo || null,
        rank: user.rank || 0,
        dailyScratched: user.dailyScratched || false,
        lastScratched: user.lastScratched
      };
      
      // Verificar se já passou um dia desde a última raspadinha
      const today = new Date().toDateString();
      if (userData.lastScratched !== today) {
        userData.dailyScratched = false;
        // Atualizar no banco de dados
        const userIndex = users.findIndex((u: any) => u.id === user.id);
        if (userIndex !== -1) {
          users[userIndex].dailyScratched = false;
          localStorage.setItem('users', JSON.stringify(users));
        }
      }
      
      setUser(userData);
      localStorage.setItem('currentUser', JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const register = async (username: string, email: string, password: string): Promise<boolean> => {
    // Simular API de registro
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userExists = users.find((u: any) => u.username === username || u.email === email);
    
    if (userExists) {
      return false;
    }

    const newUser = {
      id: Date.now().toString(),
      username,
      email,
      password,
      points: 100,
      totalDeposits: 0,
      rank: 0,
      dailyScratched: false,
      photo: null,
      lastScratched: null
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    const userData = {
      id: newUser.id,
      username: newUser.username,
      email: newUser.email,
      points: newUser.points,
      photo: null,
      totalDeposits: newUser.totalDeposits,
      rank: newUser.rank,
      dailyScratched: newUser.dailyScratched
    };
    
    setUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const updateUserPoints = (points: number) => {
    if (user) {
      const updatedUser = { ...user, points };
      setUser(updatedUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      
      // Atualizar no array de usuários
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const userIndex = users.findIndex((u: any) => u.id === user.id);
      if (userIndex !== -1) {
        users[userIndex].points = points;
        localStorage.setItem('users', JSON.stringify(users));
      }
    }
  };

  const updateUserPhoto = (photo: string | null) => {
    if (user) {
      const updatedUser = { ...user, photo };
      setUser(updatedUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      
      // Atualizar no array de usuários
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const userIndex = users.findIndex((u: any) => u.id === user.id);
      if (userIndex !== -1) {
        users[userIndex].photo = photo;
        localStorage.setItem('users', JSON.stringify(users));
      }
    }
  };

  const addDeposit = (amount: number, bonus: number) => {
    if (user) {
      const updatedUser = { 
        ...user, 
        points: user.points + bonus,
        totalDeposits: user.totalDeposits + amount
      };
      setUser(updatedUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      
      // Atualizar no array de usuários
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const userIndex = users.findIndex((u: any) => u.id === user.id);
      if (userIndex !== -1) {
        users[userIndex].points = updatedUser.points;
        users[userIndex].totalDeposits = updatedUser.totalDeposits;
        localStorage.setItem('users', JSON.stringify(users));
      }

      // Salvar histórico de depósito
      const deposits = JSON.parse(localStorage.getItem('deposits') || '[]');
      deposits.push({
        id: Date.now().toString(),
        userId: user.id,
        amount,
        bonus,
        date: new Date().toISOString(),
        status: 'confirmed',
        verified: true
      });
      localStorage.setItem('deposits', JSON.stringify(deposits));
    }
  };

  const confirmDeposit = (depositId: string) => {
    if (!user) return;

    // Buscar depósito pendente
    const pendingDeposits = JSON.parse(localStorage.getItem('pendingDeposits') || '[]');
    const depositIndex = pendingDeposits.findIndex((d: any) => d.id === depositId);
    
    if (depositIndex === -1) return;

    const deposit = pendingDeposits[depositIndex];
    
    // Adicionar pontos ao usuário
    const updatedUser = { 
      ...user, 
      points: user.points + deposit.bonus,
      totalDeposits: user.totalDeposits + deposit.amount
    };
    setUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    
    // Atualizar no array de usuários
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex((u: any) => u.id === user.id);
    if (userIndex !== -1) {
      users[userIndex].points = updatedUser.points;
      users[userIndex].totalDeposits = updatedUser.totalDeposits;
      localStorage.setItem('users', JSON.stringify(users));
    }

    // Mover para histórico confirmado
    const deposits = JSON.parse(localStorage.getItem('deposits') || '[]');
    deposits.push({
      ...deposit,
      status: 'confirmed',
      verified: true,
      confirmedAt: new Date().toISOString()
    });
    localStorage.setItem('deposits', JSON.stringify(deposits));

    // Remover dos pendentes
    pendingDeposits.splice(depositIndex, 1);
    localStorage.setItem('pendingDeposits', JSON.stringify(pendingDeposits));
  };

  const value = {
    user,
    login,
    register,
    logout,
    updateUserPoints,
    updateUserPhoto,
    addDeposit,
    confirmDeposit,
    loading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};