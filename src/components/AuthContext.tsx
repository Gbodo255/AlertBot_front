import React, { createContext, useContext, useState, useEffect } from "react"
import { authService } from "../api/client"

interface User {
  email: string
  name: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      setIsLoading(false)
      return
    }

    const fetchUser = async () => {
      try {
        const response = await authService.me()
        const currentUser = response.user
        setUser({ email: currentUser.email, name: currentUser.name })
        setIsAuthenticated(true)
      } catch (error) {
        setUser(null)
        setIsAuthenticated(false)
        localStorage.removeItem("token")
        localStorage.removeItem("alertbot_user")
      } finally {
        setIsLoading(false)
      }
    }

    fetchUser()
  }, [])

  const login = async (email: string, password: string) => {
    const response = await authService.login(email, password)
    const currentUser = response.user
    localStorage.setItem("token", response.token)
    localStorage.setItem("alertbot_user", JSON.stringify(currentUser))
    setUser({ email: currentUser.email, name: currentUser.name })
    setIsAuthenticated(true)
    setIsLoading(false)
  }

  const logout = async () => {
    try {
      await authService.logout()
    } catch (error) {
      // Ignore logout errors, just clear local auth state.
    } finally {
      setUser(null)
      setIsAuthenticated(false)
      setIsLoading(false)
      localStorage.removeItem("token")
      localStorage.removeItem("alertbot_user")
    }
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
