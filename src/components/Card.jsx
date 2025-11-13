import React from 'react'

export default function Card({ children, className = '', hover = false, ...props }) {
  const hoverClass = hover ? 'card-hover' : ''
  return (
    <div className={`card shadow-sm border-0 ${hoverClass} ${className}`} {...props}>
      {children}
    </div>
  )
}