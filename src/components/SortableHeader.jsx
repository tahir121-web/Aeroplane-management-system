import React from 'react'
import { motion } from 'framer-motion'
import { FaSort, FaSortUp, FaSortDown } from 'react-icons/fa'

export default function SortableHeader({ field, currentSort, onSort, children }) {
  const isActive = currentSort.field === field
  const direction = isActive ? currentSort.direction : null

  const handleClick = () => {
    onSort(field)
  }

  return (
    <th
      className="sortable-header"
      onClick={handleClick}
      role="columnheader"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleClick()
        }
      }}
      aria-sort={isActive ? (direction === 'asc' ? 'ascending' : 'descending') : 'none'}
      style={{ cursor: 'pointer', userSelect: 'none' }}
    >
      <div className="d-flex align-items-center justify-content-between">
        <span>{children}</span>
        <span className="sort-icon">
          {isActive ? (
            direction === 'asc' ? (
              <FaSortUp className="text-primary" />
            ) : (
              <FaSortDown className="text-primary" />
            )
          ) : (
            <FaSort className="text-muted" />
          )}
        </span>
      </div>
    </th>
  )
}

