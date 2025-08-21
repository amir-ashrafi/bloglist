const _ = require('lodash')

const dummy = (blogs) => 1

const totalLikes = (blogs) => blogs.reduce((sum, blog) => sum + blog.Likes__c, 0)

const favoriteBlog = (blogs) => {
  if (blogs.length === 0) return null
  return blogs.reduce((fav, blog) => (blog.Likes__c > fav.Likes__c ? blog : fav))
}

const mostBlogs = (blogs) => {
  if (blogs.length === 0) return null
  const grouped = _.groupBy(blogs, 'Author__c')
  const authorsWithCount = _.map(grouped, (items, author) => ({
    author,
    blogs: items.length
  }))
  return _.maxBy(authorsWithCount, 'blogs')
}

const mostLikes = (blogs) => {
  if (blogs.length === 0) return null
  const groupedByAuthor = _.groupBy(blogs, 'Author__c')
  const authorLikes = _.map(groupedByAuthor, (blogs, author) => ({
    author,
    likes: _.sumBy(blogs, 'Likes__c')
  }))
  return _.maxBy(authorLikes, 'likes')
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes
}
