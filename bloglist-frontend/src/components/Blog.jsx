import Togglable from './Togglable'
import BlogForm from './BlogForm'
import BlogList from './BlogList'
const BlogPage = ({ blogs, addBlog, blogFormRef }) => {
  return (
    <div>
      <Togglable buttonLabel="new blog" ref={blogFormRef}>
        <BlogForm createBlog={addBlog} />
      </Togglable>
      <BlogList blogs={blogs} />
    </div>
  )
}

export default BlogPage
