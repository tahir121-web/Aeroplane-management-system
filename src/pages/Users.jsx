import React, { useContext, useState } from 'react'
import { UserContext } from '../context/UserContext'
import { usePagination } from '../hooks/useData'
import Input from '../components/Input'
import Button from '../components/Button'
import Modal from '../components/Modal'
import Card from '../components/Card'
import Pagination from '../components/Pagination'
import EmptyState from '../components/EmptyState'
import { FaUser, FaEdit, FaTrash, FaSearch, FaPlus, FaUsers } from 'react-icons/fa'

export default function Users() {
  const { filteredUsers, searchTerm, setSearchTerm, addUser, updateUser, deleteUser } = useContext(UserContext)
  const { paginatedItems, currentPage, totalPages, goToPage } = usePagination(filteredUsers, 10)
  const [form, setForm] = useState({ username: '', password: '' })
  const [editing, setEditing] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}
    if (!form.username.trim()) {
      newErrors.username = 'Username is required'
    } else if (form.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters'
    }
    if (!form.password) {
      newErrors.password = 'Password is required'
    } else if (form.password.length < 4) {
      newErrors.password = 'Password must be at least 4 characters'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    if (editing) {
      updateUser(editing.id, form)
      setEditing(null)
    } else {
      addUser(form)
    }
    setForm({ username: '', password: '' })
    setShowForm(false)
    setErrors({})
  }

  const startEdit = (user) => {
    setEditing(user)
    setForm({ username: user.username, password: user.password })
    setShowForm(true)
  }

  const handleDelete = (user) => {
    setEditing(user)
    setShowModal(true)
  }

  const confirmDelete = () => {
    deleteUser(editing.id)
    setEditing(null)
    setShowModal(false)
  }

  const cancelEdit = () => {
    setEditing(null)
    setForm({ username: '', password: '' })
    setShowForm(false)
    setErrors({})
  }

  return (
    <div className="page-container">
      <div className="container-fluid py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="page-title">
              <FaUsers className="me-2 text-primary" />
              User Management
            </h2>
            <p className="text-muted">Manage system users and their accounts</p>
          </div>
          <Button
            variant="primary"
            onClick={() => {
              setShowForm(true)
              setEditing(null)
              setForm({ username: '', password: '' })
            }}
          >
            <FaPlus className="me-2" />
            Add User
          </Button>
        </div>

        <Card className="mb-4">
          <div className="card-body">
            <div className="input-group">
              <span className="input-group-text">
                <FaSearch />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </Card>

        {showForm && (
          <Card className="mb-4 border-primary">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">
                {editing ? 'Edit User' : 'Add New User'}
              </h5>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-5">
                    <Input
                      label="Username"
                      icon={FaUser}
                      value={form.username}
                      onChange={(e) => setForm({ ...form, username: e.target.value })}
                      error={errors.username}
                      required
                    />
                  </div>
                  <div className="col-md-5">
                    <Input
                      label="Password"
                      type="password"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      error={errors.password}
                      required
                    />
                  </div>
                  <div className="col-md-2 d-flex align-items-end">
                    <Button type="submit" variant="success">
                      {editing ? 'Update' : 'Add'}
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
            {filteredUsers.length === 0 ? (
              <EmptyState
                icon={FaUsers}
                title="No Users Found"
                message={searchTerm ? "Try adjusting your search criteria" : "Get started by adding your first user"}
              />
            ) : (
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead className="table-light">
                    <tr>
                      <th>ID</th>
                      <th>Username</th>
                      <th>Created</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedItems.map((u) => (
                      <tr key={u.id}>
                        <td>#{u.id}</td>
                        <td className="fw-semibold">
                          <FaUser className="me-2 text-primary" />
                          {u.username}
                        </td>
                        <td>
                          {u.createdAt
                            ? new Date(u.createdAt).toLocaleDateString()
                            : 'N/A'}
                        </td>
                        <td className="text-end">
                          <Button
                            variant="outline"
                            className="btn-sm"
                            onClick={() => startEdit(u)}
                          >
                            <FaEdit className="me-1" />
                            Edit
                          </Button>
                          <Button
                            variant="danger"
                            className="btn-sm"
                            onClick={() => handleDelete(u)}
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
            {filteredUsers.length > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={goToPage}
                itemsPerPage={10}
                totalItems={filteredUsers.length}
              />
            )}
          </div>
        </Card>

        <Modal
          show={showModal}
          onClose={() => setShowModal(false)}
          title="Confirm Delete"
        >
          <p>Are you sure you want to delete user <strong>{editing?.username}</strong>?</p>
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

