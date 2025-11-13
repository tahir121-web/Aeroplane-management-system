import React from 'react'
import { motion } from 'framer-motion'
import { FaInbox, FaSearch } from 'react-icons/fa'

export default function EmptyState({ 
  icon: Icon = FaInbox, 
  title, 
  message, 
  action 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="empty-state"
      role="status"
      aria-live="polite"
    >
      <div className="empty-state-icon">
        <Icon />
      </div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-message">{message}</p>
      {action && <div className="empty-state-action">{action}</div>}
    </motion.div>
  )
}

