import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaPlane } from 'react-icons/fa'

export default function Splash() {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => navigate('/login'), 2500)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="splash-screen">
      <div className="splash-content">
        <div className="plane-icon">
          <FaPlane />
        </div>
        <h1 className="splash-title">Airport Management System</h1>
        <p className="splash-subtitle">Efficient Flight & Booking Management</p>
        <div className="spinner-border text-light mt-4" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    </div>
  )
}