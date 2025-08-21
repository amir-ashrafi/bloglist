import { Link } from 'react-router-dom'
import {
  Paper,
  Typography,
  Box,
  List,
  ListItem,
  ListItemText,
} from '@mui/material'

const BlogList = ({ blogs }) => {
  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)

  return (
    <Paper elevation={3} sx={{ p: 3, mt: 2 }}>
      <Typography variant="h6" gutterBottom>
        Blogs
      </Typography>
      <List>
        {sortedBlogs.map((b) => (
          <ListItem
            key={b.id}
            disablePadding
            sx={{
              borderBottom: '1px solid #eee',
              '&:last-child': { borderBottom: 'none' },
            }}
          >
            <ListItemText
              primary={
                <Link
                  to={`/blogs/${b.id}`}
                  style={{ textDecoration: 'none', color: '#1976d2' }}
                >
                  {b.title}
                </Link>
              }
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  )
}

export default BlogList
