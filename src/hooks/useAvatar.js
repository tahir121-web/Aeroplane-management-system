import { useState, useRef } from 'react'
import { toast } from 'react-toastify'

export function useAvatarUpload() {
  const [avatar, setAvatar] = useState(null)
  const [preview, setPreview] = useState(null)
  const fileInputRef = useRef(null)

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file')
      return
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Image size must be less than 2MB')
      return
    }

    const reader = new FileReader()
    reader.onloadend = () => {
      setPreview(reader.result)
      setAvatar(file)
    }
    reader.readAsDataURL(file)
  }

  const handleUpload = () => {
    fileInputRef.current?.click()
  }

  const removeAvatar = () => {
    setAvatar(null)
    setPreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return {
    avatar,
    preview,
    fileInputRef,
    handleFileSelect,
    handleUpload,
    removeAvatar
  }
}

