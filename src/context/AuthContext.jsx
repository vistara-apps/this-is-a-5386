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
    // Simulate loading and check for existing session
    const savedUser = localStorage.getItem('habitflow_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Simulate login
    const userData = {
      id: '1',
      email: email,
      name: email.split('@')[0],
      subscription: 'free',
      createdAt: new Date().toISOString()
    }
    setUser(userData)
    localStorage.setItem('habitflow_user', JSON.stringify(userData))
    return userData
  }

  const signup = async (email, password, name) => {
    // Simulate signup
    const userData = {
      id: Date.now().toString(),
      email: email,
      name: name,
      subscription: 'free',
      createdAt: new Date().toISOString()
    }
    setUser(userData)
    localStorage.setItem('habitflow_user', JSON.stringify(userData))
    return userData
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('habitflow_user')
  }

  const updateSubscription = (plan) => {
    const updatedUser = { ...user, subscription: plan }
    setUser(updatedUser)
    localStorage.setItem('habitflow_user', JSON.stringify(updatedUser))
  }

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    updateSubscription
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}