import React, { useState } from 'react'
import Calendar from 'react-calendar'
import { motion, AnimatePresence } from 'framer-motion'
import { FaCalendarAlt, FaTimes } from 'react-icons/fa'
import Card from './Card'
import 'react-calendar/dist/Calendar.css'

export default function CalendarView({ tickets, onDateSelect }) {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [showCalendar, setShowCalendar] = useState(false)

  const getFlightsForDate = (date) => {
    return tickets.filter(ticket => {
      const ticketDate = new Date(ticket.date || ticket.createdAt)
      return ticketDate.toDateString() === date.toDateString()
    })
  }

  const tileContent = ({ date, view }) => {
    if (view === 'month') {
      const flights = getFlightsForDate(date)
      if (flights.length > 0) {
        return (
          <div className="calendar-flight-indicator">
            <span className="flight-count">{flights.length}</span>
          </div>
        )
      }
    }
    return null
  }

  const handleDateChange = (date) => {
    setSelectedDate(date)
    if (onDateSelect) {
      onDateSelect(date)
    }
  }

  const flightsToday = getFlightsForDate(selectedDate)

  return (
    <div className="calendar-view-container">
      <Card>
        <div className="card-header bg-white border-bottom d-flex justify-content-between align-items-center">
          <h5 className="mb-0">
            <FaCalendarAlt className="me-2 text-primary" />
            Flight Calendar
          </h5>
          <button
            className="btn btn-sm btn-outline-primary"
            onClick={() => setShowCalendar(!showCalendar)}
            aria-label="Toggle calendar view"
          >
            {showCalendar ? <FaTimes /> : <FaCalendarAlt />}
          </button>
        </div>
        <div className="card-body">
          <AnimatePresence>
            {showCalendar && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="calendar-wrapper mb-4"
              >
                <Calendar
                  onChange={handleDateChange}
                  value={selectedDate}
                  tileContent={tileContent}
                  className="custom-calendar"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="selected-date-flights">
            <h6 className="mb-3">
              Flights on {selectedDate.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </h6>
            {flightsToday.length === 0 ? (
              <p className="text-muted">No flights scheduled for this date</p>
            ) : (
              <div className="flight-list">
                {flightsToday.map(ticket => (
                  <motion.div
                    key={ticket.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flight-item mb-2 p-2 border rounded"
                  >
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <strong>{ticket.flight}</strong>
                        <span className="ms-2 text-muted">{ticket.time}</span>
                      </div>
                      <span className={`badge ${
                        ticket.status === 'On Time' ? 'bg-success' :
                        ticket.status === 'Delayed' ? 'bg-danger' :
                        ticket.status === 'Boarding' ? 'bg-warning' :
                        'bg-secondary'
                      }`}>
                        {ticket.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}

