import React, { useContext } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { RoleContext } from '../context/RoleContext'
import Layout from '../components/Layout'
import Splash from '../pages/Splash'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Dashboard from '../pages/Dashboard'
import Users from '../pages/Users'
import Tickets from '../pages/Tickets'
import Bookings from '../pages/Bookings'
import Profile from '../components/Profile'

const ProtectedRoute = ({ children, requiredPermission }) => {
  const { user } = useContext(AuthContext)
  const { hasPermission } = useContext(RoleContext)

  if (!user) {
    return <Navigate to="/login" />
  }

  if (requiredPermission && !hasPermission(user.id, requiredPermission)) {
    return (
      <Layout>
        <div className="container py-5">
          <div className="alert alert-warning" role="alert">
            <h4>Access Denied</h4>
            <p>You don't have permission to access this page.</p>
          </div>
        </div>
      </Layout>
    )
  }

  return <Layout>{children}</Layout>
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/users" 
        element={
          <ProtectedRoute requiredPermission="manage_users">
            <Users />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/tickets" 
        element={
          <ProtectedRoute requiredPermission="manage_flights">
            <Tickets />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/bookings" 
        element={
          <ProtectedRoute>
            <Bookings />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/profile" 
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } 
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}

