'use client';

import { useState, useEffect, useCallback } from 'react'

export interface User {
  id: string
  email: string
  first_name: string
  last_name: string
  role: 'donor' | 'beneficiary' | 'ngo_admin' | 'admin'
  verified: boolean
}

export interface AuthState {
  user: User | null
  token: string | null
  loading: boolean
  isAuthenticated: boolean
}

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    loading: true,
    isAuthenticated: false,
  })

  // Load auth state from localStorage on mount
  useEffect(() => {
    try {
      const token = localStorage.getItem('auth_token')
      const userStr = localStorage.getItem('user')

      if (token && userStr) {
        const user = JSON.parse(userStr)
        setAuthState({
          user,
          token,
          loading: false,
          isAuthenticated: true,
        })
      } else {
        setAuthState((prev) => ({ ...prev, loading: false }))
      }
    } catch (error) {
      console.error('[useAuth] Error loading auth state:', error)
      setAuthState((prev) => ({ ...prev, loading: false }))
    }
  }, [])

  // Login function
  const login = useCallback((user: User, token: string) => {
    localStorage.setItem('auth_token', token)
    localStorage.setItem('user', JSON.stringify(user))
    setAuthState({
      user,
      token,
      loading: false,
      isAuthenticated: true,
    })
  }, [])

  // Logout function
  const logout = useCallback(() => {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user')
    setAuthState({
      user: null,
      token: null,
      loading: false,
      isAuthenticated: false,
    })
  }, [])

  // Update user function
  const updateUser = useCallback((user: User) => {
    localStorage.setItem('user', JSON.stringify(user))
    setAuthState((prev) => ({
      ...prev,
      user,
    }))
  }, [])

  return {
    ...authState,
    login,
    logout,
    updateUser,
  }
}
