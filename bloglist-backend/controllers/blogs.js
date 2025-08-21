const express = require('express')
const blogsRouter = express.Router()
const jwt = require('jsonwebtoken')
const tokenExtractor = require('../middleware/tokenExtractor')
const userExtractor = require('../middleware/userExtractor')
const axios = require('axios')

const SALESFORCE_BASE_URL = process.env.SF_BASE_URL   // مثلا: https://your-org-dev-ed.develop.my.salesforce.com
const SALESFORCE_TOKEN = process.env.SF_TOKEN         // OAuth access token که از Salesforce گرفتی

blogsRouter.use(tokenExtractor)

// 📌 GET همه بلاگ‌ها
blogsRouter.get('/', async (req, res, next) => {
  try {
    const response = await axios.get(
      `${SALESFORCE_BASE_URL}/services/data/v57.0/query`,
      {
        headers: { Authorization: `Bearer ${SALESFORCE_TOKEN}` },
        params: {
          q: 'SELECT Id, Title__c, Url__c, Likes__c, Author__c FROM Blog__c'
        }
      }
    )
    res.json(response.data.records)
  } catch (error) {
    next(error)
  }
})

// 📌 POST ایجاد بلاگ جدید
blogsRouter.post('/', userExtractor, async (req, res) => {
  const { title, url, likes, author } = req.body

  if (!title || !url) {
    return res.status(400).json({ error: 'Title or url missing' })
  }

  let decodedToken
  try {
    decodedToken = jwt.verify(req.token, process.env.SECRET)
  } catch (err) {
    return res.status(401).json({ error: 'token missing or invalid' })
  }

  try {
    const response = await axios.post(
      `${SALESFORCE_BASE_URL}/services/data/v57.0/sobjects/Blog__c/`,
      {
        Title__c: title,
        Url__c: url,
        Likes__c: likes || 0,
        Author__c: author
      },
      {
        headers: { Authorization: `Bearer ${SALESFORCE_TOKEN}` }
      }
    )

    res.status(201).json({ id: response.data.id, title, url, likes, author })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// 📌 DELETE حذف بلاگ
blogsRouter.delete('/:id', userExtractor, async (req, res) => {
  const blogId = req.params.id
  try {
    await axios.delete(
      `${SALESFORCE_BASE_URL}/services/data/v57.0/sobjects/Blog__c/${blogId}`,
      {
        headers: { Authorization: `Bearer ${SALESFORCE_TOKEN}` }
      }
    )
    res.status(204).end()
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// 📌 PUT آپدیت بلاگ
blogsRouter.put('/:id', async (req, res) => {
  const { title, author, url, likes } = req.body
  try {
    await axios.patch(
      `${SALESFORCE_BASE_URL}/services/data/v57.0/sobjects/Blog__c/${req.params.id}`,
      { Title__c: title, Author__c: author, Url__c: url, Likes__c: likes },
      { headers: { Authorization: `Bearer ${SALESFORCE_TOKEN}` } }
    )
    res.json({ id: req.params.id, title, author, url, likes })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

module.exports = blogsRouter
