import React, { useState, useContext } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { AuthContext } from '../context/AuthContext'
import { ThemeContext } from '../context/ThemeContext'
import { 
  FaPlane, 
  FaHome, 
  FaUsers, 
  FaTicketAlt, 
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaMoon,
  FaSun,
  FaUserCircle
} from 'react-icons/fa'

export default function Layout({ children }) {
  const { user, logout } = useContext(AuthContext)
  const { theme, toggleTheme } = useContext(ThemeContext)
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!user) return children

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: FaHome },
    { path: '/users', label: 'Users', icon: FaUsers },
    { path: '/tickets', label: 'Flights', icon: FaPlane },
    { path: '/bookings', label: 'Bookings', icon: FaTicketAlt }
  ]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const sidebarVariants = {
    open: {
      x: 0,
      transition: { type: 'spring', stiffness: 300, damping: 30 }
    },
    closed: {
      x: '-100%',
      transition: { type: 'spring', stiffness: 300, damping: 30 }
    }
  }

  const overlayVariants = {
    open: { opacity: 1, pointerEvents: 'auto' },
    closed: { opacity: 0, pointerEvents: 'none' }
  }

  return (
    <div className="layout-container">
      {/* Top Navbar */}
      <nav className="top-navbar" role="navigation" aria-label="Main navigation">
        <div className="navbar-content">
          <div className="navbar-left">
            <button
              className="sidebar-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle sidebar"
              aria-expanded={sidebarOpen}
            >
              <FaBars />
            </button>
            <Link to="/dashboard" className="navbar-brand">
              <FaPlane className="brand-icon" />
              <span className="brand-text">Airport Management</span>
            </Link>
          </div>
          
          <div className="navbar-right">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <FaMoon /> : <FaSun />}
            </button>
            <div className="user-menu">
              <FaUserCircle className="user-avatar" />
              <span className="user-name">{user.username}</span>
            </div>
            <button
              className="logout-btn"
              onClick={handleLogout}
              aria-label="Logout"
            >
              <FaSignOutAlt />
            </button>
          </div>
        </div>
      </nav>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            className="sidebar-overlay"
            variants={overlayVariants}
            initial="closed"
            animate="open"
            exit="closed"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={`sidebar ${sidebarOpen ? 'open' : ''}`}
        variants={sidebarVariants}
        initial="closed"
        animate={sidebarOpen ? 'open' : 'closed'}
        role="complementary"
        aria-label="Sidebar navigation"
      >
        <div className="sidebar-header">
          <h3>Menu</h3>
          <button
            className="sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <FaTimes />
          </button>
        </div>
        <nav className="sidebar-nav" role="navigation">
          {navItems.map(item => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`sidebar-item ${isActive ? 'active' : ''}`}
                onClick={() => setSidebarOpen(false)}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="sidebar-icon" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </motion.aside>

      {/* Main Content */}
      <main className="main-content" role="main">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="content-wrapper"
        >
          {children}
        </motion.div>
      </main>
    </div>
  )
}