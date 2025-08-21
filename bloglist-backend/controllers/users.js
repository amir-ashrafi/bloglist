const bcrypt = require('bcrypt')
const usersRouter = require('express').Router()
const axios = require('axios')

const SALESFORCE_BASE_URL = process.env.SF_BASE_URL
const SALESFORCE_TOKEN = process.env.SF_TOKEN

// ایجاد کاربر جدید
usersRouter.post('/', async (req, res) => {
  const { username, name, password } = req.body

  if (!username || !password) {
    return res.status(400).json({ error: 'username and password are required' })
  }
  if (username.length < 3 || password.length < 3) {
    return res.status(400).json({ error: 'username and password must be at least 3 characters long' })
  }

  try {
    // بررسی اینکه نام کاربری تکراری نباشد
    const checkResponse = await axios.get(
      `${SALESFORCE_BASE_URL}/services/data/v57.0/query`,
      {
        headers: { Authorization: `Bearer ${SALESFORCE_TOKEN}` },
        params: {
          q: `SELECT Id FROM User__c WHERE Username__c='${username}'`
        }
      }
    )
    if (checkResponse.data.records.length > 0) {
      return res.status(400).json({ error: 'username must be unique' })
    }

    const saltRounds = 10
    const passwordHash = await bcrypt.hash(password, saltRounds)

    // ایجاد رکورد در Salesforce
    const createResponse = await axios.post(
      `${SALESFORCE_BASE_URL}/services/data/v57.0/sobjects/User__c/`,
      {
        Username__c: username,
        Name__c: name,
        Password_Hash__c: passwordHash
      },
      { headers: { Authorization: `Bearer ${SALESFORCE_TOKEN}` } }
    )

    res.status(201).json({
      id: createResponse.data.id,
      username,
      name
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Creating user failed' })
  }
})

// گرفتن لیست کاربران
usersRouter.get('/', async (req, res) => {
  try {
    const response = await axios.get(
      `${SALESFORCE_BASE_URL}/services/data/v57.0/query`,
      {
        headers: { Authorization: `Bearer ${SALESFORCE_TOKEN}` },
        params: { q: 'SELECT Id, Username__c, Name__c FROM User__c' }
      }
    )
    const users = response.data.records
    res.json(users)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Fetching users failed' })
  }
})

module.exports = usersRouter
