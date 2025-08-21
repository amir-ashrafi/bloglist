import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { updateBlog, removeBlog } from '../redux/blogSlice'
import { setNotification, clearNotification } from '../redux/notificationSlice'
import blogService from '../services/blogs'
import {
  Box,
  Button,
  Typography,
  TextField,
  Card,
  CardContent,
  CardActions,
  Divider,
  List,
  ListItem,
  ListItemText,
} from '@mui/material'

const BlogView = ({ user }) => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const blogFromStore = useSelector((state) =>
    state.blogs.find((b) => b.id === id)
  )
  const [blog, setBlog] = useState(blogFromStore)
  const [newComment, setNewComment] = useState('')

  useEffect(() => {
    if (blogFromStore) {
      setBlog({ ...blogFromStore, comments: blogFromStore.comments ?? [] })
    } else {
      blogService.getAll().then((all) => {
        const b = all.find((b) => b.id === id)
        setBlog({ ...b, comments: b.comments ?? [] })
      })
    }
  }, [blogFromStore, id])

  if (!blog) {
    return <Typography>Loading blog...</Typography>
  }

  const notify = (msg, type = 'success') => {
    dispatch(setNotification({ message: msg, type }))
    setTimeout(() => dispatch(clearNotification()), 4000)
  }

  const like = async () => {
    try {
      await dispatch(
        updateBlog({
          id: blog.id,
          updatedData: {
            user: blog.user.id || blog.user._id,
            title: blog.title,
            author: blog.author,
            url: blog.url,
            likes: blog.likes + 1,
          },
        })
      ).unwrap()
      notify(`Liked '${blog.title}'`)
    } catch {
      notify('Error liking blog', 'error')
    }
  }

  const remove = async () => {
    if (window.confirm(`Delete '${blog.title}'?`)) {
      try {
        await dispatch(removeBlog(blog.id)).unwrap()
        notify(`Deleted '${blog.title}'`)
      } catch {
        notify('Error deleting blog', 'error')
      }
    }
  }

  const submitComment = async (e) => {
    e.preventDefault()
    try {
      const updatedBlog = await blogService.addComment(blog.id, newComment)
      setBlog({ ...updatedBlog, comments: updatedBlog.comments ?? [] })
      notify('Comment added')
      setNewComment('')
    } catch {
      notify('Error adding comment', 'error')
    }
  }

  const comments = blog.comments ?? []

  return (
    <Card sx={{ maxWidth: 600, margin: 'auto', mt: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {blog.title} by {blog.author}
        </Typography>

        <Typography variant="body1" sx={{ mb: 1 }}>
          <a href={blog.url} target="_blank" rel="noopener noreferrer">
            {blog.url}
          </a>
        </Typography>

        <Box display="flex" alignItems="center" gap={1} sx={{ mb: 1 }}>
          <Typography variant="body2">Likes: {blog.likes}</Typography>
          <Button onClick={like} size="small" variant="outlined">
            Like
          </Button>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          Added by {blog.user?.name || 'anonymous'}
        </Typography>

        {user?.username === blog.user?.username && (
          <Button
            onClick={remove}
            size="small"
            color="error"
            variant="contained"
          >
            Remove
          </Button>
        )}

        <Divider sx={{ my: 2 }} />

        <Typography variant="h6" gutterBottom>
          Comments
        </Typography>

        <Box
          component="form"
          onSubmit={submitComment}
          display="flex"
          flexDirection="column"
          gap={2}
        >
          <TextField
            label="Add a comment"
            variant="outlined"
            value={newComment}
            onChange={({ target }) => setNewComment(target.value)}
            required
            size="small"
          />
          <Button type="submit" variant="contained">
            Add comment
          </Button>
        </Box>

        {comments.length === 0 ? (
          <Typography variant="body2" sx={{ mt: 2 }}>
            No comments yet
          </Typography>
        ) : (
          <List dense sx={{ mt: 2 }}>
            {comments.map((comment, index) => (
              <ListItem key={index} disablePadding>
                <ListItemText primary={comment} />
              </ListItem>
            ))}
          </List>
        )}
      </CardContent>
    </Card>
  )
}

export default BlogView
