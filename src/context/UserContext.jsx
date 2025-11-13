import React, { createContext, useState, useEffect } from 'react'
import { toast } from 'react-toastify'

export const UserContext = createContext()

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('users')
    return saved ? JSON.parse(saved) : []
  })

  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users))
  }, [users])

  const addUser = (user) => {
    const newUser = { 
      ...user, 
      id: Date.now(),
      createdAt: new Date().toISOString()
    }
    setUsers(prev => [...prev, newUser])
    toast.success(`User ${user.username} added successfully`)
  }

  const updateUser = (id, updatedUser) => {
    setUsers(prev => prev.map(u => 
      u.id === id ? { ...u, ...updatedUser, updatedAt: new Date().toISOString() } : u
    ))
    toast.success('User updated successfully')
  }

  const deleteUser = (id) => {
    const user = users.find(u => u.id === id)
    setUsers(prev => prev.filter(u => u.id !== id))
    toast.success(`User ${user?.username} deleted successfully`)
  }

  const filteredUsers = users.filter(user =>
    user.username.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <UserContext.Provider value={{ 
      users, 
      filteredUsers,
      searchTerm,
      setSearchTerm,
      addUser, 
      updateUser, 
      deleteUser 
    }}>
      {children}
    </UserContext.Provider>
  )
}

