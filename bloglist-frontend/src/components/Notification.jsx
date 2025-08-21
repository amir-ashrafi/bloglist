import React from 'react'
import { useSelector } from 'react-redux'
import { Alert, Box } from '@mui/material'

const Notification = () => {
  const notification = useSelector((state) => state.notification)

  if (!notification || !notification.message) return null

  const { message, type = 'success' } = notification

  return (
    <Box sx={{ mb: 2 }}>
      <Alert severity={type}>{message}</Alert>
    </Box>
  )
}

export default Notification
