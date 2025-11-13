import React, { useContext, useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { motion } from 'framer-motion'
import { AuthContext } from '../context/AuthContext'
import { useAvatarUpload } from '../hooks/useAvatar'
import { userSchema } from './FormInput'
import Card from './Card'
import Input from './Input'
import Button from './Button'
import { FaUser, FaCamera, FaTimes, FaSave } from 'react-icons/fa'
import { toast } from 'react-toastify'

export default function Profile() {
  const { user, updateUser } = useContext(AuthContext)
  const { preview, fileInputRef, handleFileSelect, removeAvatar } = useAvatarUpload()
  const [editing, setEditing] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: yupResolver(userSchema),
    defaultValues: {
      username: user?.username || '',
      password: ''
    }
  })

  const onSubmit = (data) => {
    // In a real app, you'd update the user profile here
    toast.success('Profile updated successfully')
    setEditing(false)
    reset()
  }

  const avatarUrl = preview || `https://ui-avatars.com/api/?name=${user?.username}&background=667eea&color=fff&size=128`

  return (
    <div className="profile-container">
      <Card>
        <div className="card-body">
          <div className="profile-header text-center mb-4">
            <div className="avatar-wrapper position-relative d-inline-block">
              <img
                src={avatarUrl}
                alt={`${user?.username}'s avatar`}
                className="profile-avatar"
              />
              {editing && (
                <motion.button
                  className="avatar-upload-btn"
                  onClick={() => fileInputRef.current?.click()}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Upload avatar"
                >
                  <FaCamera />
                </motion.button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="d-none"
                aria-label="Select avatar image"
              />
            </div>
            <h3 className="mt-3">{user?.username}</h3>
            <p className="text-muted">Member since {new Date().getFullYear()}</p>
          </div>

          {editing ? (
            <motion.form
              onSubmit={handleSubmit(onSubmit)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <Input
                label="Username"
                icon={FaUser}
                {...register('username')}
                error={errors.username?.message}
                disabled={!editing}
              />
              <Input
                label="New Password"
                type="password"
                {...register('password')}
                error={errors.password?.message}
                placeholder="Leave blank to keep current password"
              />
              <div className="d-flex gap-2">
                <Button type="submit" variant="success">
                  <FaSave className="me-2" />
                  Save Changes
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setEditing(false)
                    reset()
                  }}
                >
                  <FaTimes className="me-2" />
                  Cancel
                </Button>
              </div>
            </motion.form>
          ) : (
            <div className="text-center">
              <Button variant="primary" onClick={() => setEditing(true)}>
                <FaUser className="me-2" />
                Edit Profile
              </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}

