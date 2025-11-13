import React, { createContext, useState, useEffect } from 'react'
import { toast } from 'react-toastify'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('authUser')
    return savedUser ? JSON.parse(savedUser) : null
  })

  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) {
      localStorage.setItem('authUser', JSON.stringify(user))
    } else {
      localStorage.removeItem('authUser')
    }
  }, [user])

  const login = async (username, password) => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      const found = users.find(u => u.username === username && u.password === password)
      
      if (found) {
        setUser({ username, id: found.id, role: found.role || 'viewer' })
        toast.success(`Welcome back, ${username}!`)
        return true
      }
      toast.error('Invalid credentials')
      return false
    } catch (error) {
      toast.error('Login failed. Please try again.')
      return false
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    toast.info('Logged out successfully')
  }

  const register = async (username, password, role = 'viewer') => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      
      if (users.some(u => u.username === username)) {
        toast.error('Username already taken')
        return false
      }

      const newUser = { 
        id: Date.now(), 
        username, 
        password,
        role,
        createdAt: new Date().toISOString()
      }
      
      users.push(newUser)
      localStorage.setItem('users', JSON.stringify(users))
      setUser({ username, id: newUser.id, role })
      toast.success(`Account created! Welcome, ${username}!`)
      return true
    } catch (error) {
      toast.error('Registration failed. Please try again.')
      return false
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

