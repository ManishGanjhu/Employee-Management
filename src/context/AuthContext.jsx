import { useMemo, useState } from 'react'
import { AuthContext } from './auth-context.js'
import { authService } from '../services/authService.js'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getSession())
  const [isAuthenticating, setIsAuthenticating] = useState(false)

  const login = async (email, password) => {
    setIsAuthenticating(true)
    try {
      const sessionUser = await authService.login(email, password)
      setUser(sessionUser)
      return sessionUser
    } finally {
      setIsAuthenticating(false)
    }
  }

  const logout = () => {
    authService.logout()
    setUser(null)
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAuthenticating,
      login,
      logout,
    }),
    [user, isAuthenticating],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
