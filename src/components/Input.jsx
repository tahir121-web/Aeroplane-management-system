import React from 'react'

export default function Input({ label, error, icon: Icon, ...props }) {
  return (
    <div className="mb-3">
      {label && (
        <label className="form-label fw-semibold">
          {Icon && <Icon className="me-2" />}
          {label}
        </label>
      )}
      <input 
        className={`form-control ${error ? 'is-invalid' : ''}`}
        {...props}
      />
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  )
}