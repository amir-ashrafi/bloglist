// src/App.jsx
import { useEffect, useRef, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Routes, Route, Link, Navigate } from 'react-router-dom'

import BlogPage from './components/Blog' // اضافه کن
import User from './components/User' // اضافه کنید
import Users from './components/Users'
import Notification from './components/Notification'
import BlogView from './components/BlogView'
import blogService from './services/blogs'
import loginService from './services/login'
import { Link as RouterLink } from 'react-router-dom'
import { Button } from '@mui/material'
import { TextField, Box, Typography, Paper, ButtonGroup } from '@mui/material'

import {
  fetchBlogs,
  createBlog,
  updateBlog,
  removeBlog,
} from './redux/blogSlice'
import { setNotification, clearNotification } from './redux/notificationSlice'
import { setUser, clearUser } from './redux/userSlice'

const App = () => {
  const dispatch = useDispatch()
  const blogs = useSelector((state) => state.blogs)
  const notification = useSelector((state) => state.notification)
  const user = useSelector((state) => state.user)

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const blogFormRef = useRef()

  // load blogs
  useEffect(() => {
    dispatch(fetchBlogs())
  }, [dispatch])

  // load user from LS
  useEffect(() => {
    const logged = window.localStorage.getItem('loggedBlogAppUser')
    if (logged) {
      const userData = JSON.parse(logged)
      dispatch(setUser(userData))
      blogService.setToken(userData.token)
    }
  }, [dispatch])

  const notify = (msg, type = 'success') => {
    dispatch(setNotification({ message: msg, type }))
    setTimeout(() => dispatch(clearNotification()), 5000)
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      const logged = await loginService.login({ username, password })
      window.localStorage.setItem('loggedBlogAppUser', JSON.stringify(logged))
      dispatch(setUser(logged))
      blogService.setToken(logged.token)
      setUsername('')
      setPassword('')
      notify(`${logged.name} logged in`)
    } catch {
      notify('Wrong username or password', 'error')
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogAppUser')
    dispatch(clearUser())
    notify('Logged out')
  }

  const addBlog = async (data) => {
    try {
      await dispatch(createBlog(data)).unwrap()
      notify(`A new blog '${data.title}' added`)
      blogFormRef.current.toggleVisibility()
    } catch {
      notify('Error creating blog', 'error')
    }
  }

  const handleLike = async (blog) => {
    const updated = {
      id: blog.id,
      updatedData: {
        user: blog.user.id || blog.user._id,
        title: blog.title,
        author: blog.author,
        url: blog.url,
        likes: blog.likes + 1,
      },
    }
    try {
      await dispatch(updateBlog(updated)).unwrap()
      notify(`Liked '${blog.title}'`)
    } catch {
      notify('Error liking blog', 'error')
    }
  }

  const handleDelete = async (blog) => {
    if (!window.confirm(`Remove '${blog.title}'?`)) return
    try {
      await dispatch(removeBlog(blog.id)).unwrap()
      notify(`Deleted '${blog.title}'`)
    } catch {
      notify('Error deleting blog', 'error')
    }
  }

  if (!user) {
    return (
      <Paper elevation={3} sx={{ p: 4, maxWidth: 400, mx: 'auto', mt: 6 }}>
        <Notification />
        <Typography variant="h5" gutterBottom>
          Log in
        </Typography>
        <Box
          component="form"
          onSubmit={handleLogin}
          noValidate
          sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
        >
          <TextField
            label="Username"
            variant="outlined"
            value={username}
            onChange={({ target }) => setUsername(target.value)}
            required
          />
          <TextField
            label="Password"
            type="password"
            variant="outlined"
            value={password}
            onChange={({ target }) => setPassword(target.value)}
            required
          />
          <Button variant="contained" type="submit">
            login
          </Button>
        </Box>
      </Paper>
    )
  }
  return (
    <div
      style={{
        margin: 0,
        padding: 0,
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100vh',
      }}
    >
      <Notification />
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          width: '100%',
          backgroundColor: '#344CB7',
          borderRadius: '10px',
        }}
      >
        <ButtonGroup variant="text" aria-label="navigation buttons">
          <Button sx={{ color: 'white' }} component={RouterLink} to="/">
            blogs
          </Button>
          <Button sx={{ color: 'white' }} component={RouterLink} to="/users">
            users
          </Button>
          <Button sx={{ color: 'white' }} onClick={handleLogout}>
            logout
          </Button>
        </ButtonGroup>
        <Box sx={{ fontStyle: 'italic', color: 'white' }}>
          {user.name} logged in
        </Box>
      </Box>
      <Typography
        sx={{ display: 'flex', justifyContent: 'center', padding: '10px' }}
        variant="h6"
        gutterBottom
      >
        Blog app
      </Typography>
      <Routes>
        <Route
          path="/"
          element={
            <BlogPage
              blogs={blogs}
              addBlog={addBlog}
              blogFormRef={blogFormRef}
            />
          }
        />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<User />} />
        <Route path="/blogs/:id" element={<BlogView user={user} />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  )
}

export default App
