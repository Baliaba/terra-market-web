'use client';

import React, { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react';
import { User, Session, AuthError } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase/client';

export interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string, metadata?: Record<string, unknown>) => Promise<{ error: AuthError | null, data : {
    user: User | null
    session: Session | null
  } | null }>;
  signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>;
  signOut: () => Promise<{ error: AuthError | null }>;
  resetPassword: (email: string) => Promise<{ error: AuthError | null }>;
  waitForUser: (timeoutMs?: number) => Promise<User | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { readonly children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Récupérer la session initiale
    const getInitialSession = async () => {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (error) {
        console.error('Erreur lors de la récupération de la session:', error);
      } else {
        setSession(session);
        setUser(session?.user ?? null);
      }
      setLoading(false);
    };

    getInitialSession();

    // Écouter les changements d'authentification
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('🔄 Auth state changed:', event, !!session);
        
        setSession(session);
        setUser(session?.user ?? null);
        
        if (event === 'SIGNED_IN') {
          console.log('✅ User signed in:', session?.user?.email);
          // Attendre un peu avant de désactiver le loading pour stabiliser l'UI
          setTimeout(() => setLoading(false), 200);
        } else if (event === 'SIGNED_OUT') {
          console.log('🚪 User signed out');
          setLoading(false);
        } else if (event === 'TOKEN_REFRESHED') {
          console.log('🔄 Token refreshed');
          setLoading(false);
        } else {
          // Pour les autres événements, désactiver le loading normalement
          setLoading(false);
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signUp = useCallback(async (email: string, password: string, metadata?: Record<string, unknown>) => {
    try {
      setLoading(true);
      const { error, data } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: metadata
        }
      });
      
      return { error , data };
    } catch (error) {
      console.error('Erreur lors de l\'inscription:', error);
      return { error: error as AuthError, data: null };
    } finally {
      setLoading(false);
    }
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    try {
      setLoading(true);
      console.log('🔐 AuthContext: Tentative de connexion pour', email);
      
      const { error, data } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      console.log('📧 AuthContext: Réponse Supabase:', { 
        error: error?.message, 
        user: data?.user?.email,
        session: !!data?.session 
      });
      
      if (!error && data?.session) {
        console.log('✅ AuthContext: Session établie avec succès');
        // Ne pas setLoading(false) immédiatement pour éviter les conflits UI
        setTimeout(() => setLoading(false), 100);
      } else if (error) {
        console.log('❌ AuthContext: Erreur de connexion:', error.message);
        setLoading(false);
      }
      
      return { error };
    } catch (error) {
      console.error('💥 AuthContext: Erreur lors de la connexion:', error);
      setLoading(false);
      return { error: error as AuthError };
    }
  }, []);

  const signOut = useCallback(async () => {
    try {
      setLoading(true);
      const { error } = await supabase.auth.signOut();
      return { error };
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
      return { error: error as AuthError };
    } finally {
      setLoading(false);
    }
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      return { error };
    } catch (error) {
      console.error('Erreur lors de la réinitialisation du mot de passe:', error);
      return { error: error as AuthError };
    }
  }, []);

  const waitForUser = useCallback(async (timeoutMs: number = 5000): Promise<User | null> => {
    return new Promise((resolve) => {
      if (user) {
        resolve(user);
        return;
      }

      const timeout = setTimeout(() => {
        resolve(null);
      }, timeoutMs);

      const unsubscribe = supabase.auth.onAuthStateChange((event, session) => {
        if (session?.user) {
          clearTimeout(timeout);
          unsubscribe.data.subscription.unsubscribe();
          resolve(session.user);
        }
      });
    });
  }, [user]);

  const value: AuthContextType = useMemo(() => ({
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut,
    resetPassword,
    waitForUser,
  }), [user, session, loading, signUp, signIn, signOut, resetPassword, waitForUser]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
