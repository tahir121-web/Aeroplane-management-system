import React from 'react'

export default function LoadingSpinner({ size = 'md', fullScreen = false }) {
  const sizeClasses = {
    sm: 'spinner-border-sm',
    md: '',
    lg: 'spinner-border-lg'
  }

  const spinner = (
    <div className={`spinner-border text-primary ${sizeClasses[size]}`} role="status">
      <span className="visually-hidden">Loading...</span>
    </div>
  )

  if (fullScreen) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        {spinner}
      </div>
    )
  }

  return spinner
}

