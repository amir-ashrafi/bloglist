import { useState, useImperativeHandle, forwardRef } from 'react'
import { Button, Box } from '@mui/material'

const Togglable = forwardRef(({ buttonLabel, children }, ref) => {
  const [visible, setVisible] = useState(false)

  const toggleVisibility = () => setVisible(!visible)

  useImperativeHandle(ref, () => ({ toggleVisibility }))

  const buttonSx = {
    display: 'flex',
    gap: 2,
    maxWidth: 400,
    mx: 'auto',
    mt: 2,
    border: '1px solid #ddd',
    borderRadius: 2,
  }

  return (
    <Box>
      {!visible && (
        <Button variant="contained" sx={buttonSx} onClick={toggleVisibility}>
          {buttonLabel}
        </Button>
      )}

      {visible && (
        <Box>
          {children}
          <Button variant="outlined" sx={buttonSx} onClick={toggleVisibility}>
            cancel
          </Button>
        </Box>
      )}
    </Box>
  )
})

Togglable.displayName = 'Togglable'

export default Togglable
