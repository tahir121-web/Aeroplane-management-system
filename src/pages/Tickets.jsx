import React, { useContext, useState } from 'react'
import { TicketContext } from '../context/TicketContext'
import { usePagination } from '../hooks/useData'
import Input from '../components/Input'
import Button from '../components/Button'
import Modal from '../components/Modal'
import Card from '../components/Card'
import Pagination from '../components/Pagination'
import EmptyState from '../components/EmptyState'
import { 
  FaPlane, 
  FaEdit, 
  FaTrash, 
  FaSearch, 
  FaPlus, 
  FaClock,
  FaDoorOpen,
  FaFilter
} from 'react-icons/fa'

export default function Tickets() {
  const { 
    filteredTickets, 
    searchTerm, 
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    addTicket, 
    updateTicket, 
    deleteTicket 
  } = useContext(TicketContext)
  
  const { paginatedItems, currentPage, totalPages, goToPage } = usePagination(filteredTickets, 10)
  
  const [form, setForm] = useState({ flight: '', time: '', gate: '', status: 'On Time' })
  const [editing, setEditing] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [errors, setErrors] = useState({})

  const statusOptions = ['On Time', 'Delayed', 'Boarding', 'Cancelled']

  const validate = () => {
    const newErrors = {}
    if (!form.flight.trim()) {
      newErrors.flight = 'Flight name is required'
    }
    if (!form.time) {
      newErrors.time = 'Time is required'
    }
    if (!form.gate.trim()) {
      newErrors.gate = 'Gate is required'
    }
    if (!form.status) {
      newErrors.status = 'Status is required'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    if (editing) {
      updateTicket(editing.id, form)
      setEditing(null)
    } else {
      addTicket(form)
    }
    setForm({ flight: '', time: '', gate: '', status: 'On Time' })
    setShowForm(false)
    setErrors({})
  }

  const startEdit = (ticket) => {
    setEditing(ticket)
    setForm({ 
      flight: ticket.flight, 
      time: ticket.time, 
      gate: ticket.gate, 
      status: ticket.status 
    })
    setShowForm(true)
  }

  const handleDelete = (ticket) => {
    setEditing(ticket)
    setShowModal(true)
  }

  const confirmDelete = () => {
    deleteTicket(editing.id)
    setEditing(null)
    setShowModal(false)
  }

  const cancelEdit = () => {
    setEditing(null)
    setForm({ flight: '', time: '', gate: '', status: 'On Time' })
    setShowForm(false)
    setErrors({})
  }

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

  return (
    <div className="page-container">
      <div className="container-fluid py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="page-title">
              <FaPlane className="me-2 text-primary" />
              Flight Management
            </h2>
            <p className="text-muted">Manage flights, schedules, and gates</p>
          </div>
          <Button
            variant="primary"
            onClick={() => {
              setShowForm(true)
              setEditing(null)
              setForm({ flight: '', time: '', gate: '', status: 'On Time' })
            }}
          >
            <FaPlus className="me-2" />
            Add Flight
          </Button>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-md-8">
            <Card>
              <div className="card-body">
                <div className="input-group">
                  <span className="input-group-text">
                    <FaSearch />
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search flights or gates..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
            </Card>
          </div>
          <div className="col-md-4">
            <Card>
              <div className="card-body">
                <div className="input-group">
                  <span className="input-group-text">
                    <FaFilter />
                  </span>
                  <select
                    className="form-select"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="all">All Status</option>
                    {statusOptions.map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {showForm && (
          <Card className="mb-4 border-primary">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">
                {editing ? 'Edit Flight' : 'Add New Flight'}
              </h5>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-3">
                    <Input
                      label="Flight Name"
                      icon={FaPlane}
                      value={form.flight}
                      onChange={(e) => setForm({ ...form, flight: e.target.value })}
                      error={errors.flight}
                      placeholder="e.g., AA123"
                      required
                    />
                  </div>
                  <div className="col-md-3">
                    <Input
                      label="Time"
                      type="time"
                      icon={FaClock}
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      error={errors.time}
                      required
                    />
                  </div>
                  <div className="col-md-3">
                    <Input
                      label="Gate"
                      icon={FaDoorOpen}
                      value={form.gate}
                      onChange={(e) => setForm({ ...form, gate: e.target.value })}
                      error={errors.gate}
                      placeholder="e.g., A12"
                      required
                    />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label fw-semibold">Status</label>
                    <select
                      className={`form-select ${errors.status ? 'is-invalid' : ''}`}
                      value={form.status}
                      onChange={(e) => setForm({ ...form, status: e.target.value })}
                      required
                    >
                      {statusOptions.map(status => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                    {errors.status && (
                      <div className="invalid-feedback">{errors.status}</div>
                    )}
                  </div>
                  <div className="col-12">
                    <Button type="submit" variant="success">
                      {editing ? 'Update Flight' : 'Add Flight'}
                    </Button>
                    <Button type="button" variant="secondary" onClick={cancelEdit}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          </Card>
        )}

        <Card>
          <div className="card-body">
            {filteredTickets.length === 0 ? (
              <EmptyState
                icon={FaPlane}
                title="No Flights Found"
                message={searchTerm || statusFilter !== 'all' ? "Try adjusting your filters" : "Get started by adding your first flight"}
              />
            ) : (
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead className="table-light">
                    <tr>
                      <th>Flight</th>
                      <th>Time</th>
                      <th>Gate</th>
                      <th>Status</th>
                      <th>Bookings</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedItems.map((t) => (
                      <tr key={t.id}>
                        <td className="fw-bold">
                          <FaPlane className="me-2 text-primary" />
                          {t.flight}
                        </td>
                        <td>
                          <FaClock className="me-2 text-muted" />
                          {t.time}
                        </td>
                        <td>
                          <span className="badge bg-secondary">{t.gate}</span>
                        </td>
                        <td>
                          <span className={`badge ${getStatusBadgeClass(t.status)}`}>
                            {t.status}
                          </span>
                        </td>
                        <td>
                          <span className="badge bg-info">
                            {t.bookedBy?.length || 0} booked
                          </span>
                        </td>
                        <td className="text-end">
                          <Button
                            variant="outline"
                            className="btn-sm"
                            onClick={() => startEdit(t)}
                          >
                            <FaEdit className="me-1" />
                            Edit
                          </Button>
                          <Button
                            variant="danger"
                            className="btn-sm"
                            onClick={() => handleDelete(t)}
                          >
                            <FaTrash className="me-1" />
                            Delete
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {filteredTickets.length > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={goToPage}
                itemsPerPage={10}
                totalItems={filteredTickets.length}
              />
            )}
          </div>
        </Card>

        <Modal
          show={showModal}
          onClose={() => setShowModal(false)}
          title="Confirm Delete"
        >
          <p>Are you sure you want to delete flight <strong>{editing?.flight}</strong>?</p>
          <p className="text-muted small">This action cannot be undone.</p>
          <div className="d-flex gap-2">
            <Button variant="danger" onClick={confirmDelete}>
              <FaTrash className="me-1" />
              Delete
            </Button>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  )
}

