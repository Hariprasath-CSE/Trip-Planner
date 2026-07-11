/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from 'react'
import { loginUser, registerUser } from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('tripPlannerToken'))
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('tripPlannerUser')
    try {
      return storedUser ? JSON.parse(storedUser) : null
    } catch {
      localStorage.removeItem('tripPlannerUser')
      return null
    }
  })

  const login = async (credentials) => {
    const response = await loginUser(credentials)
    const authToken = response.data?.token || response.data?.jwt || response.data?.accessToken
    const authUser = {
      name: response.data?.name || response.data?.user?.name || 'Traveler',
      email: response.data?.email || credentials.email,
    }

    if (!authToken) {
      throw new Error('Login response did not include a token.')
    }

    localStorage.setItem('tripPlannerToken', authToken)
    localStorage.setItem('tripPlannerUser', JSON.stringify(authUser))
    setToken(authToken)
    setUser(authUser)
    return response
  }

  const register = async (payload) => registerUser(payload)

  const logout = () => {
    localStorage.removeItem('tripPlannerToken')
    localStorage.removeItem('tripPlannerUser')
    setToken(null)
    setUser(null)
  }

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      login,
      register,
      logout,
    }),
    [token, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return context
}
