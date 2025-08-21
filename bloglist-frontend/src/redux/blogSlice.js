// src/redux/blogSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import blogService from '../services/blogs'

export const fetchBlogs = createAsyncThunk('blogs/fetchAll', async () => {
  const blogs = await blogService.getAll()
  return blogs
})

export const createBlog = createAsyncThunk('blogs/create', async (blogData) => {
  const created = await blogService.create(blogData)
  return created
})

// new thunk: update (like)
export const updateBlog = createAsyncThunk(
  'blogs/update',
  async ({ id, updatedData }) => {
    const updated = await blogService.update(id, updatedData)
    return updated
  }
)

// new thunk: remove
export const removeBlog = createAsyncThunk('blogs/remove', async (id) => {
  await blogService.remove(id)
  return id
})

const blogSlice = createSlice({
  name: 'blogs',
  initialState: [],
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBlogs.fulfilled, (_, action) => action.payload)
      .addCase(createBlog.fulfilled, (state, action) => {
        state.push(action.payload)
      })
      .addCase(updateBlog.fulfilled, (state, action) => {
        const updated = action.payload
        return state.map((b) =>
          b.id !== updated.id ? b : { ...b, likes: updated.likes }
        )
      })
      .addCase(removeBlog.fulfilled, (state, action) => {
        const id = action.payload
        return state.filter((b) => b.id !== id)
      })
  },
})

export default blogSlice.reducer
