import { useState } from 'react'
import { Box, TextField, Button, Typography } from '@mui/material'

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    createBlog({ title, author, url })
    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        maxWidth: 400,
        mx: 'auto',
        mt: 0,
        p: 3,
        border: '1px solid #ddd',
        borderRadius: 2,
        backgroundColor: '#f9f9f9',
      }}
    >
      <Typography variant="h6">Create New Blog</Typography>

      <TextField
        label="Title"
        id="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter title"
        variant="outlined"
        fullWidth
      />

      <TextField
        label="Author"
        id="author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Enter author"
        variant="outlined"
        fullWidth
      />

      <TextField
        label="URL"
        id="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter URL"
        variant="outlined"
        fullWidth
      />

      <Button type="submit" variant="contained" color="primary">
        Create
      </Button>
    </Box>
  )
}

export default BlogForm
