import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
  Typography,
  List,
  ListItem,
  ListItemText,
  Paper,
  Box,
} from '@mui/material'

const User = () => {
  const { id } = useParams()
  const users = useSelector((state) => state.blogs.map((b) => b.user))
  const uniqueUsers = [...new Map(users.map((u) => [u.id, u])).values()]
  const user = uniqueUsers.find((u) => u.id === id)

  const userBlogs = useSelector((state) =>
    state.blogs.filter((b) => b.user && (b.user.id === id || b.user._id === id))
  )

  if (!user) {
    return <Typography>Loading...</Typography>
  }

  return (
    <Paper elevation={3} sx={{ p: 3, mt: 1 }}>
      <Typography variant="h4" gutterBottom>
        {user.name}
      </Typography>

      <Typography variant="h6" gutterBottom>
        Added blogs
      </Typography>

      <List>
        {userBlogs.map((blog) => (
          <ListItem key={blog.id} sx={{ pl: 0 }}>
            <ListItemText primary={blog.title} />
          </ListItem>
        ))}
      </List>
    </Paper>
  )
}

export default User
