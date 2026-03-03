import React, { createContext, useState, useCallback } from 'react'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const login = useCallback(async (email, password) => {
    setLoading(true)
    setError(null)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      let userData = null

      // Mock user data based on credentials
      if (email === 'admin@example.com' && password === 'admin123') {
        userData = {
          id: 1,
          email,
          name: 'Admin User',
          role: 'admin',
          avatar: '👨‍💼',
          permissions: ['view_all', 'edit_all', 'delete_all', 'manage_users']
        }
      } else if (email === 'user@example.com' && password === 'user123') {
        userData = {
          id: 2,
          email,
          name: 'John Doe',
          role: 'user',
          avatar: '👤',
          permissions: ['view_own', 'edit_own']
        }
      } else if (email === 'user2@example.com' && password === 'user123') {
        userData = {
          id: 3,
          email,
          name: 'Jane Smith',
          role: 'user',
          avatar: '👩‍💼',
          permissions: ['view_own', 'edit_own']
        }
      } else {
        throw new Error('Invalid credentials')
      }

      setUser(userData)
      localStorage.setItem('user', JSON.stringify(userData))
      setLoading(false)
      return userData
    } catch (err) {
      setError(err.message)
      setLoading(false)
      throw err
    }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setError(null)
    localStorage.removeItem('user')
  }, [])

  const updateProfile = useCallback((updates) => {
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    localStorage.setItem('user', JSON.stringify(updatedUser))
  }, [user])

  const value = {
    user,
    loading,
    error,
    login,
    logout,
    updateProfile,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    isUser: user?.role === 'user'
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
