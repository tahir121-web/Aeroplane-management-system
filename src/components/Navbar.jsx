import React, { useContext } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { FaPlane, FaUser, FaSignOutAlt, FaHome } from 'react-icons/fa'

export default function Navbar() {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  if (!user) return null

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: FaHome },
    { path: '/users', label: 'Users', icon: FaUser },
    { path: '/tickets', label: 'Flights', icon: FaPlane },
    { path: '/bookings', label: 'Bookings', icon: FaPlane }
  ]

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-gradient-primary shadow-sm">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/dashboard">
          <FaPlane className="me-2" />
          Airport Management
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            {navItems.map(item => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <li key={item.path} className="nav-item">
                  <Link
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    to={item.path}
                  >
                    <Icon className="me-1" />
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
          <div className="d-flex align-items-center">
            <span className="navbar-text me-3">
              <FaUser className="me-1" />
              {user.username}
            </span>
            <button
              className="btn btn-outline-light btn-sm"
              onClick={handleLogout}
            >
              <FaSignOutAlt className="me-1" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

