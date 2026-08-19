'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { IUser, IGuestLoginResponse, ThemeMode } from '@ablespace/shared';
import { apiClient, ApiError } from '../lib/api-client';

interface AuthContextType {
  user: IUser | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  loginAsGuest: () => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<IUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();
  const pathname = usePathname();

  const logout = useCallback(async () => {
    try {
      if (token) {
        await apiClient.post('/auth/logout').catch(() => {});
      }
    } finally {
      localStorage.removeItem('ablespace_auth_token');
      localStorage.removeItem('ablespace_user');
      setToken(null);
      setUser(null);
      router.push('/login');
    }
  }, [token, router]);

  const refreshProfile = useCallback(async () => {
    const storedToken = localStorage.getItem('ablespace_auth_token');
    if (!storedToken) {
      setIsLoading(false);
      return;
    }

    try {
      setToken(storedToken);
      const profile = await apiClient.get<IUser>('/auth/me');
      setUser(profile);
      localStorage.setItem('ablespace_user', JSON.stringify(profile));

      // Sync theme preference if set on user
      if (profile.themePreference) {
        const root = document.documentElement;
        if (profile.themePreference === ThemeMode.DARK) {
          root.classList.add('dark');
        } else {
          root.classList.remove('dark');
        }
        localStorage.setItem('ablespace_theme', profile.themePreference);
      }
    } catch (err) {
      localStorage.removeItem('ablespace_auth_token');
      localStorage.removeItem('ablespace_user');
      setToken(null);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loginAsGuest = async () => {
    setIsLoading(true);
    try {
      const response = await apiClient.post<IGuestLoginResponse>('/auth/guest');
      localStorage.setItem('ablespace_auth_token', response.accessToken);
      localStorage.setItem('ablespace_user', JSON.stringify(response.user));
      setToken(response.accessToken);
      setUser(response.user);

      // Seed initial sample tasks for fresh guest experience
      await apiClient.post('/tasks/seed').catch(() => {});

      router.push('/');
    } catch (err: any) {
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshProfile();

    const handleUnauthorized = () => {
      logout();
    };

    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => {
      window.removeEventListener('auth:unauthorized', handleUnauthorized);
    };
  }, [refreshProfile, logout]);

  // Handle route protection
  useEffect(() => {
    if (!isLoading) {
      const isPublicRoute = pathname === '/login';
      if (!user && !isPublicRoute) {
        router.push('/login');
      } else if (user && isPublicRoute) {
        router.push('/');
      }
    }
  }, [user, isLoading, pathname, router]);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        isAuthenticated: !!user,
        loginAsGuest,
        logout,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
