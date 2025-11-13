import React, { createContext, useState, useEffect } from 'react'

export const RoleContext = createContext()

export const RoleProvider = ({ children }) => {
  const [roles, setRoles] = useState(() => {
    const saved = localStorage.getItem('userRoles')
    return saved ? JSON.parse(saved) : {}
  })

  useEffect(() => {
    localStorage.setItem('userRoles', JSON.stringify(roles))
  }, [roles])

  const setUserRole = (userId, role) => {
    setRoles(prev => ({ ...prev, [userId]: role }))
  }

  const getUserRole = (userId) => {
    return roles[userId] || 'viewer'
  }

  const hasPermission = (userId, permission) => {
    const role = getUserRole(userId)
    const permissions = {
      admin: ['create', 'read', 'update', 'delete', 'manage_users', 'manage_flights'],
      staff: ['create', 'read', 'update', 'manage_flights'],
      viewer: ['read']
    }
    return permissions[role]?.includes(permission) || false
  }

  return (
    <RoleContext.Provider value={{ setUserRole, getUserRole, hasPermission }}>
      {children}
    </RoleContext.Provider>
  )
}

