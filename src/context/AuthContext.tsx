import React, { createContext, useState, useEffect, useContext, use } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, User } from 'firebase/auth';
import { auth } from '../config/firebaseConfig';

//criando o tipo de contexto

interface AuthContextData {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

//criando o contexto
const AuthContext = createContext<AuthContextData>({} as AuthContextData);

//criando o provider
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  //persistência do usuário logado no app, para não precisar logar toda vez que abrir o app

  useEffect(() => {
    console.log('[AuthContext] Setting up auth listener...');
    
    const unsubscribe = onAuthStateChanged(auth, (userLogged) => {
      console.log('[AuthContext] onAuthStateChanged fired:', userLogged?.email || 'null');
      setUser(userLogged);
      setLoading(false);
    });

    return () => {
      console.log('[AuthContext] Cleaning up auth listener');
      unsubscribe();
    };
  }, []);

  const refreshUser = async () => {
    try {
      console.log('[AuthContext] refreshUser called');
      const current = auth.currentUser;
      console.log('[AuthContext] auth.currentUser:', current?.email || 'null');
      
      // Força sincronização imediata
      setUser(current);
      
      // Se existir usuário, tenta fazer reload para atualizar claims
      if (current && (current as any).reload) {
        try {
          await (current as any).reload();
          console.log('[AuthContext] after reload:', current?.email || 'null');
        } catch (reloadErr) {
          console.warn('[AuthContext] reload failed:', reloadErr);
        }
      }
    } catch (err) {
      console.warn('[AuthContext] refreshUser error', err);
    }
  };

  //funçao de login
  const login = async (email: string, password: string) => {
    console.log('[AuthContext] login called for:', email);
    await signInWithEmailAndPassword(auth, email, password);
  };

  //funçao de logout
  const logout = async () => {
    console.log('[AuthContext] logout called');
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

//hook para usar o contexto de autenticação
export function useAuth () {
  return useContext(AuthContext);
}