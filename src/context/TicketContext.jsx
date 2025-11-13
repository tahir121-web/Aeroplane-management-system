import React, { createContext, useState, useEffect } from 'react'
import { toast } from 'react-toastify'

export const TicketContext = createContext()

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState(() => {
    const saved = localStorage.getItem('tickets')
    return saved ? JSON.parse(saved) : []
  })

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem('tickets', JSON.stringify(tickets))
  }, [tickets])

  const addTicket = (ticket) => {
    const newTicket = { 
      ...ticket, 
      id: Date.now(), 
      bookedBy: [],
      createdAt: new Date().toISOString()
    }
    setTickets(prev => [...prev, newTicket])
    toast.success(`Flight ${ticket.flight} added successfully`)
  }

  const updateTicket = (id, updatedTicket) => {
    setTickets(prev => prev.map(t => 
      t.id === id ? { ...t, ...updatedTicket, updatedAt: new Date().toISOString() } : t
    ))
    toast.success('Flight updated successfully')
  }

  const deleteTicket = (id) => {
    const ticket = tickets.find(t => t.id === id)
    setTickets(prev => prev.filter(t => t.id !== id))
    toast.success(`Flight ${ticket?.flight} deleted successfully`)
  }

  const bookTicket = (ticketId, userId) => {
    setTickets(prev => prev.map(t => {
      if (t.id === ticketId && !t.bookedBy.includes(userId)) {
        return { ...t, bookedBy: [...t.bookedBy, userId] }
      }
      return t
    }))
    toast.success('Ticket booked successfully')
  }

  const cancelBooking = (ticketId, userId) => {
    setTickets(prev => prev.map(t => 
      t.id === ticketId 
        ? { ...t, bookedBy: t.bookedBy.filter(id => id !== userId) }
        : t
    ))
    toast.info('Booking cancelled')
  }

  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = ticket.flight.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.gate.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <TicketContext.Provider value={{ 
      tickets, 
      filteredTickets,
      searchTerm,
      setSearchTerm,
      statusFilter,
      setStatusFilter,
      addTicket, 
      updateTicket, 
      deleteTicket,
      bookTicket,
      cancelBooking
    }}>
      {children}
    </TicketContext.Provider>
  )
}

