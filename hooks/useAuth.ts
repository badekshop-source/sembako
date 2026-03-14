'use client';

import { useState, useEffect } from 'react';
import type { User } from '@/types';

interface UseAuthReturn {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  refresh: () => Promise<void>;
}

/**
 * Client-side auth hook
 *
 * Provides access to the current user session and auth state
 */
export function useAuth(): UseAuthReturn {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/auth/session');
      if (response.ok) {
        const data = await response.json();
        setUser(data.user || null);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error('Failed to fetch session:', error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin' || user?.role === 'superadmin',
    isSuperAdmin: user?.role === 'superadmin',
    refresh,
  };
}

/**
 * Simplified hook to just check if user is authenticated
 */
export function useIsAuthenticated(): boolean {
  const { isAuthenticated, isLoading } = useAuth();
  return isAuthenticated && !isLoading;
}

/**
 * Hook to check if current user has admin role
 */
export function useIsAdmin(): boolean {
  const { isAdmin, isLoading } = useAuth();
  return isAdmin && !isLoading;
}

/**
 * Hook to get current user (null if not authenticated)
 */
export function useCurrentUser(): User | null {
  const { user } = useAuth();
  return user;
}
