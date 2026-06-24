import { useState, useEffect, useCallback } from 'react';
import type { User, Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase/client';
import {
  signUpWithEmail,
  signInWithPassword,
  signInWithGoogle as supabaseSignInWithGoogle,
  signOut as supabaseSignOut,
} from '../lib/supabase/auth';

export interface AuthState {
  loading: boolean;
  initialized: boolean;
  error: string | null;
  user: User | null;
  session: Session | null;
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    loading: true,
    initialized: false,
    error: null,
    user: null,
    session: null,
  });

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setState({
        loading: false,
        initialized: true,
        error: null,
        user: session?.user ?? null,
        session,
      });
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setState((prev) => ({
          ...prev,
          loading: false,
          initialized: true,
          user: session?.user ?? null,
          session,
        }));
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const signUp = useCallback(async (email: string, password: string, fullName: string) => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    const { data, error } = await signUpWithEmail(email, password, fullName);

    if (error) {
      setState((prev) => ({ ...prev, loading: false, error: error.message }));
      return { success: false, error: error.message };
    }

    setState((prev) => ({ ...prev, loading: false, user: data.user, error: null }));
    return { success: true, user: data.user };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    const { data, error } = await signInWithPassword(email, password);

    if (error) {
      setState((prev) => ({ ...prev, loading: false, error: error.message }));
      return { success: false, error: error.message };
    }

    setState((prev) => ({ ...prev, loading: false, user: data.user, error: null }));
    return { success: true, user: data.user };
  }, []);

  const loginWithGoogle = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    const { error } = await supabaseSignInWithGoogle();

    if (error) {
      setState((prev) => ({ ...prev, loading: false, error: error.message }));
      return { success: false, error: error.message };
    }
    return { success: true };
  }, []);

  const signOut = useCallback(async () => {
    await supabaseSignOut();
    return { success: true };
  }, []);

  const logout = signOut;

  return {
    ...state,
    signUp,
    login,
    loginWithGoogle,
    logout,
    signOut,
  };
}