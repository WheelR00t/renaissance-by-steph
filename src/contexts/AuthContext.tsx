import React, { createContext, useContext, useEffect, useState } from 'react';
import { authAPI, api } from '../config/api';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  isAdmin: boolean;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (userData: any) => Promise<{ error?: string }>;
  signOut: () => Promise<any>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Vérifier si un token existe au démarrage
    const token = localStorage.getItem('auth_token');
    if (token) {
      api.setToken(token);
      // Vérifier la validité du token
      authAPI.getProfile()
        .then(({ user }) => {
          setUser(user);
        })
        .catch(() => {
          // Token invalide, le supprimer
          api.clearToken();
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      const response = await authAPI.login(email, password);
      api.setToken(response.token);
      setUser(response.user);
      return {};
    } catch (error: any) {
      return { error: error.message };
    }
  };

  const signUp = async (userData: any) => {
    try {
      const response = await authAPI.register(userData);
      api.setToken(response.token);
      setUser(response.user);
      return {};
    } catch (error: any) {
      return { error: error.message };
    }
  };

  const signOut = async () => {
    api.clearToken();
    setUser(null);
    return {};
  };

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};