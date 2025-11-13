import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AuthContext } from '../context/AuthContext'
import { UserContext } from '../context/UserContext'
import { TicketContext } from '../context/TicketContext'
import Card from '../components/Card'
import CalendarView from '../components/CalendarView'
import { 
  FaUsers, 
  FaPlane, 
  FaTicketAlt, 
  FaChartLine,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle
} from 'react-icons/fa'

export default function Dashboard() {
  const { user } = useContext(AuthContext)
  const { users } = useContext(UserContext)
  const { tickets } = useContext(TicketContext)

  const stats = [
    {
      title: 'Total Users',
      value: users.length,
      icon: FaUsers,
      color: 'primary',
      link: '/users'
    },
    {
      title: 'Total Flights',
      value: tickets.length,
      icon: FaPlane,
      color: 'success',
      link: '/tickets'
    },
    {
      title: 'Total Bookings',
      value: tickets.reduce((sum, t) => sum + (t.bookedBy?.length || 0), 0),
      icon: FaTicketAlt,
      color: 'info',
      link: '/bookings'
    },
    {
      title: 'Active Flights',
      value: tickets.filter(t => t.status === 'On Time' || t.status === 'Boarding').length,
      icon: FaCheckCircle,
      color: 'warning',
      link: '/tickets'
    }
  ]

  const recentFlights = tickets.slice(-5).reverse()
  const statusCounts = {
    'On Time': tickets.filter(t => t.status === 'On Time').length,
    'Delayed': tickets.filter(t => t.status === 'Delayed').length,
    'Boarding': tickets.filter(t => t.status === 'Boarding').length,
    'Cancelled': tickets.filter(t => t.status === 'Cancelled').length
  }

  return (
    <div className="dashboard-container">
      <div className="container-fluid py-4">
        <div className="row mb-4">
          <div className="col-12">
            <h2 className="page-title">
              Welcome back, <span className="text-primary">{user?.username}</span>!
            </h2>
            <p className="text-muted">Here's what's happening with your airport management</p>
          </div>
        </div>

        <div className="row g-4 mb-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="col-md-6 col-lg-3">
                <Link to={stat.link} className="text-decoration-none">
                  <Card hover className="h-100">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <p className="text-muted mb-1 small">{stat.title}</p>
                          <h3 className="mb-0 fw-bold">{stat.value}</h3>
                        </div>
                        <div className={`stat-icon bg-${stat.color} bg-opacity-10 text-${stat.color}`}>
                          <Icon />
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              </div>
            )
          })}
        </div>

        <div className="row g-4">
          <div className="col-lg-8">
            <Card>
              <div className="card-header bg-white border-bottom">
                <h5 className="mb-0 fw-bold">
                  <FaPlane className="me-2 text-primary" />
                  Recent Flights
                </h5>
              </div>
              <div className="card-body">
                {recentFlights.length === 0 ? (
                  <div className="text-center py-5">
                    <FaPlane className="text-muted mb-3" size={48} />
                    <p className="text-muted mb-0">No flights available</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover">
                      <thead>
                        <tr>
                          <th>Flight</th>
                          <th>Time</th>
                          <th>Gate</th>
                          <th>Status</th>
                          <th>Bookings</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentFlights.map(ticket => (
                          <tr key={ticket.id}>
                            <td className="fw-semibold">
                              <FaPlane className="me-2 text-primary" />
                              {ticket.flight}
                            </td>
                            <td>
                              <FaClock className="me-2 text-muted" />
                              {ticket.time}
                            </td>
                            <td>
                              <span className="badge bg-secondary">{ticket.gate}</span>
                            </td>
                            <td>
                              <span className={`badge ${
                                ticket.status === 'On Time' ? 'bg-success' :
                                ticket.status === 'Delayed' ? 'bg-danger' :
                                ticket.status === 'Boarding' ? 'bg-warning' :
                                'bg-secondary'
                              }`}>
                                {ticket.status}
                              </span>
                            </td>
                            <td>
                              <span className="badge bg-info">
                                {ticket.bookedBy?.length || 0} booked
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </Card>
          </div>

          <div className="col-lg-4">
            <Card>
              <div className="card-header bg-white border-bottom">
                <h5 className="mb-0 fw-bold">
                  <FaChartLine className="me-2 text-primary" />
                  Flight Status
                </h5>
              </div>
              <div className="card-body">
                <div className="status-list">
                  <div className="status-item">
                    <FaCheckCircle className="text-success me-2" />
                    <span>On Time: <strong>{statusCounts['On Time']}</strong></span>
                  </div>
                  <div className="status-item">
                    <FaClock className="text-warning me-2" />
                    <span>Boarding: <strong>{statusCounts['Boarding']}</strong></span>
                  </div>
                  <div className="status-item">
                    <FaExclamationTriangle className="text-danger me-2" />
                    <span>Delayed: <strong>{statusCounts['Delayed']}</strong></span>
                  </div>
                  <div className="status-item">
                    <FaPlane className="text-secondary me-2" />
                    <span>Cancelled: <strong>{statusCounts['Cancelled']}</strong></span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="mt-4">
              <div className="card-header bg-white border-bottom">
                <h5 className="mb-0 fw-bold">Quick Actions</h5>
              </div>
              <div className="card-body">
                <Link to="/users" className="btn btn-outline-primary w-100 mb-2">
                  <FaUsers className="me-2" />
                  Manage Users
                </Link>
                <Link to="/tickets" className="btn btn-outline-success w-100 mb-2">
                  <FaPlane className="me-2" />
                  Manage Flights
                </Link>
                <Link to="/bookings" className="btn btn-outline-info w-100">
                  <FaTicketAlt className="me-2" />
                  View Bookings
                </Link>
              </div>
            </Card>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-12">
            <CalendarView tickets={tickets} />
          </div>
        </div>
      </div>
    </div>
  )
}