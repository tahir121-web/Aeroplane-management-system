import React, { useContext, useState } from 'react'
import { UserContext } from '../context/UserContext'
import { TicketContext } from '../context/TicketContext'
import Card from '../components/Card'
import Button from '../components/Button'
import { 
  FaPlane, 
  FaUser, 
  FaTicketAlt, 
  FaClock,
  FaDoorOpen,
  FaCheckCircle,
  FaTimesCircle,
  FaSearch
} from 'react-icons/fa'

export default function Bookings() {
  const { users } = useContext(UserContext)
  const { tickets, bookTicket, cancelBooking } = useContext(TicketContext)
  const [selectedUser, setSelectedUser] = useState('')

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'On Time':
        return 'bg-success'
      case 'Delayed':
        return 'bg-danger'
      case 'Boarding':
        return 'bg-warning'
      case 'Cancelled':
        return 'bg-secondary'
      default:
        return 'bg-secondary'
    }
  }

  const getUserBookings = (userId) => {
    return tickets.filter(t => t.bookedBy?.includes(userId))
  }

  const getAvailableUsers = (ticket) => {
    return users.filter(u => !ticket.bookedBy?.includes(u.id))
  }

  return (
    <div className="page-container">
      <div className="container-fluid py-4">
        <div className="mb-4">
          <h2 className="page-title">
            <FaTicketAlt className="me-2 text-primary" />
            Booking Management
          </h2>
          <p className="text-muted">Book and manage flight tickets for users</p>
        </div>

        <div className="row mb-4">
          <div className="col-md-4">
            <Card>
              <div className="card-header bg-white border-bottom">
                <h5 className="mb-0">
                  <FaUser className="me-2 text-primary" />
                  Filter by User
                </h5>
              </div>
              <div className="card-body">
                <div className="input-group">
                  <span className="input-group-text">
                    <FaSearch />
                  </span>
                  <select
                    className="form-select"
                    value={selectedUser}
                    onChange={(e) => setSelectedUser(e.target.value)}
                  >
                    <option value="">All Users</option>
                    {users.map(u => (
                      <option key={u.id} value={u.id}>{u.username}</option>
                    ))}
                  </select>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-lg-6">
            <Card>
              <div className="card-header bg-white border-bottom">
                <h5 className="mb-0">
                  <FaPlane className="me-2 text-success" />
                  Available Flights
                </h5>
              </div>
              <div className="card-body">
                {tickets.length === 0 ? (
                  <div className="text-center py-5">
                    <FaPlane className="text-muted mb-3" size={48} />
                    <h5 className="text-muted mb-2">No flights available</h5>
                    <p className="text-muted mb-0">Add some flights to start booking</p>
                  </div>
                ) : (
                  <div className="flight-list">
                    {tickets.map(ticket => {
                      const availableUsers = getAvailableUsers(ticket)
                      const isBooked = ticket.bookedBy?.length > 0
                      
                      return (
                        <Card key={ticket.id} hover className="mb-3">
                          <div className="card-body">
                            <div className="d-flex justify-content-between align-items-start mb-3">
                              <div>
                                <h6 className="fw-bold mb-1">
                                  <FaPlane className="me-2 text-primary" />
                                  {ticket.flight}
                                </h6>
                                <div className="small text-muted">
                                  <FaClock className="me-1" />
                                  {ticket.time} | 
                                  <FaDoorOpen className="ms-2 me-1" />
                                  Gate {ticket.gate}
                                </div>
                              </div>
                              <span className={`badge ${getStatusBadgeClass(ticket.status)}`}>
                                {ticket.status}
                              </span>
                            </div>
                            
                            <div className="mb-3">
                              <small className="text-muted">
                                Booked by: <strong>{ticket.bookedBy?.length || 0} user(s)</strong>
                              </small>
                              {isBooked && (
                                <div className="mt-2">
                                  {ticket.bookedBy.map(uid => {
                                    const user = users.find(u => u.id === uid)
                                    return user ? (
                                      <span key={uid} className="badge bg-info me-1 mb-1">
                                        {user.username}
                                      </span>
                                    ) : null
                                  })}
                                </div>
                              )}
                            </div>

                            {availableUsers.length > 0 ? (
                              <div className="input-group">
                                <select
                                  className="form-select form-select-sm"
                                  onChange={(e) => {
                                    if (e.target.value) {
                                      bookTicket(ticket.id, Number(e.target.value))
                                      e.target.value = ''
                                    }
                                  }}
                                  defaultValue=""
                                >
                                  <option value="">Select user to book...</option>
                                  {availableUsers.map(u => (
                                    <option key={u.id} value={u.id}>
                                      {u.username}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            ) : (
                              <div className="alert alert-secondary mb-0 py-2" role="alert">
                                <FaCheckCircle className="me-2" />
                                All users have booked this flight
                              </div>
                            )}
                          </div>
                        </Card>
                      )
                    })}
                  </div>
                )}
              </div>
            </Card>
          </div>

          <div className="col-lg-6">
            <Card>
              <div className="card-header bg-white border-bottom">
                <h5 className="mb-0">
                  <FaUser className="me-2 text-info" />
                  User Bookings
                </h5>
              </div>
              <div className="card-body">
                {users.length === 0 ? (
                  <div className="text-center py-5">
                    <FaUser className="text-muted mb-3" size={48} />
                    <h5 className="text-muted mb-2">No users available</h5>
                    <p className="text-muted mb-0">Add some users to start booking</p>
                  </div>
                ) : (
                  <div className="user-bookings-list">
                    {users
                      .filter(u => !selectedUser || u.id === Number(selectedUser))
                      .map(user => {
                        const bookings = getUserBookings(user.id)
                        return (
                          <Card key={user.id} hover className="mb-3">
                            <div className="card-body">
                              <div className="d-flex justify-content-between align-items-center mb-3">
                                <h6 className="mb-0 fw-bold">
                                  <FaUser className="me-2 text-primary" />
                                  {user.username}
                                </h6>
                                <span className="badge bg-primary">
                                  {bookings.length} booking{bookings.length !== 1 ? 's' : ''}
                                </span>
                              </div>
                              
                              {bookings.length === 0 ? (
                                <div className="alert alert-light mb-0 py-2" role="alert">
                                  <FaTimesCircle className="me-2" />
                                  No bookings
                                </div>
                              ) : (
                                <div className="booking-list">
                                  {bookings.map(ticket => (
                                    <div key={ticket.id} className="booking-item">
                                      <div className="d-flex justify-content-between align-items-center">
                                        <div>
                                          <strong>{ticket.flight}</strong>
                                          <div className="small text-muted">
                                            <FaClock className="me-1" />
                                            {ticket.time} | Gate {ticket.gate}
                                          </div>
                                        </div>
                                        <div className="d-flex align-items-center gap-2">
                                          <span className={`badge ${getStatusBadgeClass(ticket.status)}`}>
                                            {ticket.status}
                                          </span>
                                          <Button
                                            variant="danger"
                                            className="btn-sm"
                                            onClick={() => cancelBooking(ticket.id, user.id)}
                                            aria-label={`Cancel booking for ${ticket.flight}`}
                                          >
                                            <FaTimesCircle />
                                          </Button>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </Card>
                        )
                      })}
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}