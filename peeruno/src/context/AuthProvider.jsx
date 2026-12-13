import { useCallback, useMemo, useState } from 'react'
import { developmentAuthAdapter } from '../services/authService'
import { AuthContext } from './authContext'

export function AuthProvider({ children, authService = developmentAuthAdapter }) {
  const [session, setSession] = useState(() => authService.getSession())

  const login = useCallback(async (email, password) => {
    if (!password) throw new Error('Password is required')
    const nextSession = await authService.login(email, password)
    setSession(nextSession)
    return nextSession
  }, [authService])

  const register = useCallback(async (details) => {
    const nextSession = await authService.register(details)
    setSession(nextSession)
    return nextSession
  }, [authService])

  const logout = useCallback(async () => {
    await authService.logout()
    setSession(null)
  }, [authService])

  const value = useMemo(() => ({
    session,
    user: session?.user || null,
    isAuthenticated: Boolean(session),
    login,
    register,
    logout,
  }), [session, login, register, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
