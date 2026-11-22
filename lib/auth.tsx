import React, { createContext, useContext, useEffect, useState } from 'react';
import { api, ApiError, setApiToken, setUnauthorizedHandler } from './api';
import { tokenStorage } from './tokenStorage';

export interface MyProfile { id: string; fullName: string; email: string; role: 'user' | 'admin'; suspended: boolean }

interface AuthValue {
  loading: boolean;
  profile: MyProfile | null;
  notice: string;
  signIn: (email: string, password: string) => Promise<string | null>;
  signInAdmin: (email: string, password: string) => Promise<string | null>;
  signUp: (name: string, email: string, password: string) => Promise<string | null>;
  signUpAdmin: (name: string, email: string, password: string, inviteCode: string) => Promise<string | null>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<string | null>;
  completeReset: (token: string, password: string) => Promise<string | null>;
  clearNotice: () => void;
}

const Ctx = createContext<AuthValue>(null as unknown as AuthValue);
const msg = (e: unknown) => (e instanceof ApiError ? e.message : 'Something went wrong. Try again.');

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<MyProfile | null>(null);
  const [booted, setBooted] = useState(false);
  const [notice, setNotice] = useState('');

  const end = async () => { setApiToken(null); await tokenStorage.clear(); setProfile(null); };

  useEffect(() => {
    setUnauthorizedHandler(() => { end(); });
    (async () => {
      const saved = await tokenStorage.get();
      if (saved) {
        setApiToken(saved);
        try {
          const { user } = await api<{ user: MyProfile }>('/auth/me');
          setProfile(user);
        } catch (e) {
          await end();
          if (e instanceof ApiError && e.status === 403) setNotice(e.message);
        }
      }
      setBooted(true);
    })();
  }, []);

  const start = async (d: { token: string; user: MyProfile }) => {
    setApiToken(d.token);
    await tokenStorage.set(d.token);
    setProfile(d.user);
  };

  const attempt = async (path: string, body: object): Promise<string | null> => {
    try { await start(await api(path, { method: 'POST', body })); return null; } catch (e) { return msg(e); }
  };

  const value: AuthValue = {
    loading: !booted,
    profile, notice,
    clearNotice: () => setNotice(''),
    signIn: (email, password) => attempt('/auth/login', { email, password }),
    signInAdmin: (email, password) => attempt('/auth/admin-login', { email, password }),
    signUp: (name, email, password) => attempt('/auth/signup', { name, email, password }),
    signUpAdmin: (name, email, password, inviteCode) => attempt('/auth/admin-signup', { name, email, password, inviteCode }),
    signOut: end,
    resetPassword: async (email) => {
      try { await api('/auth/forgot', { method: 'POST', body: { email } }); return null; } catch (e) { return msg(e); }
    },
    completeReset: async (token, password) => {
      try { await api('/auth/reset', { method: 'POST', body: { token, password } }); return null; } catch (e) { return msg(e); }
    },
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);
