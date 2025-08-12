import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext({})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate auth check - in real app, this would check localStorage/sessionStorage
    // or make an API call to verify authentication
    const mockUser = localStorage.getItem('mockUser')
    if (mockUser) {
      setUser(JSON.parse(mockUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Mock login - in real app, this would call your authentication API
    if (email && password) {
      const mockUserData = {
        userId: 'user_' + Math.random().toString(36).substr(2, 9),
        email: email,
        stripeCustomerId: 'cus_' + Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString()
      }
      localStorage.setItem('mockUser', JSON.stringify(mockUserData))
      setUser(mockUserData)
      return { success: true }
    }
    return { success: false, error: 'Invalid credentials' }
  }

  const logout = () => {
    localStorage.removeItem('mockUser')
    setUser(null)
  }

  const signup = async (email, password) => {
    // Mock signup
    return login(email, password)
  }

  const value = {
    user,
    login,
    logout,
    signup,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}