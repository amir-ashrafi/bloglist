import { createSlice } from '@reduxjs/toolkit'

const notificationSlice = createSlice({
  name: 'notification',
  initialState: { message: null, type: 'success' },
  reducers: {
    setNotification(state, action) {
      return {
        message: action.payload.message,
        type: action.payload.type,
      }
    },
    clearNotification() {
      return { message: null, type: 'success' }
    },
  },
})

export const { setNotification, clearNotification } = notificationSlice.actions
export default notificationSlice.reducer
