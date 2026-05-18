import { useState, useEffect } from 'react'

const AUTH_KEY = 'lapetus_admin_auth'
const DEFAULT_PASSWORD = 'admin123' // Change this to your desired password

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const auth = localStorage.getItem(AUTH_KEY)
    setIsAuthenticated(auth === 'true')
    setLoading(false)
  }, [])

  const login = (password) => {
    if (password === DEFAULT_PASSWORD) {
      localStorage.setItem(AUTH_KEY, 'true')
      setIsAuthenticated(true)
      return true
    }
    return false
  }

  const logout = () => {
    localStorage.removeItem(AUTH_KEY)
    setIsAuthenticated(false)
  }

  return { isAuthenticated, loading, login, logout }
}
