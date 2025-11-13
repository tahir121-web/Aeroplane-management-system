import React, { useEffect } from 'react'
import { FaTimes } from 'react-icons/fa'

export default function Modal({ show, onClose, title, children, size = 'md' }) {
  useEffect(() => {
    if (show) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [show])

  if (!show) return null

  const sizeClasses = {
    sm: 'modal-sm',
    md: '',
    lg: 'modal-lg',
    xl: 'modal-xl'
  }

  return (
    <div 
      className="modal-backdrop show fade" 
      style={{ zIndex: 1050 }}
      onClick={onClose}
    >
      <div 
        className="modal d-block fade show" 
        tabIndex="-1"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`modal-dialog modal-dialog-centered ${sizeClasses[size]}`}>
          <div className="modal-content shadow-lg border-0">
            {title && (
              <div className="modal-header border-bottom">
                <h5 className="modal-title fw-bold">{title}</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={onClose}
                  aria-label="Close"
                ></button>
              </div>
            )}
            <div className="modal-body">{children}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

