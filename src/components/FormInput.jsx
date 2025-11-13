import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { motion } from 'framer-motion'
import Input from './Input'

export default function FormInput({ 
  name, 
  label, 
  type = 'text', 
  icon: Icon,
  validation,
  ...props 
}) {
  const {
    register,
    formState: { errors }
  } = useForm()

  return (
    <div className="form-group">
      <Input
        label={label}
        icon={Icon}
        type={type}
        error={errors[name]?.message}
        {...register(name, validation)}
        {...props}
        aria-invalid={errors[name] ? 'true' : 'false'}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
      />
      {errors[name] && (
        <motion.div
          id={`${name}-error`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="error-message"
          role="alert"
        >
          {errors[name].message}
        </motion.div>
      )}
    </div>
  )
}

export function useFormValidation(schema) {
  return useForm({
    resolver: yupResolver(schema),
    mode: 'onChange'
  })
}

// Validation schemas
export const loginSchema = yup.object().shape({
  username: yup.string()
    .min(3, 'Username must be at least 3 characters')
    .required('Username is required'),
  password: yup.string()
    .min(4, 'Password must be at least 4 characters')
    .required('Password is required')
})

export const registerSchema = yup.object().shape({
  username: yup.string()
    .min(3, 'Username must be at least 3 characters')
    .required('Username is required'),
  password: yup.string()
    .min(4, 'Password must be at least 4 characters')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    )
    .required('Password is required'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Please confirm your password')
})

export const userSchema = yup.object().shape({
  username: yup.string()
    .min(3, 'Username must be at least 3 characters')
    .required('Username is required'),
  password: yup.string()
    .min(4, 'Password must be at least 4 characters')
    .required('Password is required')
})

export const ticketSchema = yup.object().shape({
  flight: yup.string()
    .required('Flight name is required')
    .matches(/^[A-Z]{2}\d{3,4}$/, 'Flight must be in format like AA123'),
  time: yup.string().required('Time is required'),
  gate: yup.string().required('Gate is required'),
  status: yup.string()
    .oneOf(['On Time', 'Delayed', 'Boarding', 'Cancelled'], 'Invalid status')
    .required('Status is required')
})

