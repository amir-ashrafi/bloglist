const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const loginRouter = require('express').Router()
const axios = require('axios')

const SALESFORCE_BASE_URL = process.env.SF_BASE_URL
const SALESFORCE_TOKEN = process.env.SF_TOKEN

loginRouter.post('/', async (req, res) => {
  const { username, password } = req.body

  try {
    // جستجوی کاربر در Salesforce
    const response = await axios.get(
      `${SALESFORCE_BASE_URL}/services/data/v57.0/query`,
      {
        headers: { Authorization: `Bearer ${SALESFORCE_TOKEN}` },
        params: {
          q: `SELECT Id, Username__c, Password_Hash__c, Name__c FROM User__c WHERE Username__c='${username}'`
        }
      }
    )

    const records = response.data.records
    if (!records || records.length === 0) {
      return res.status(401).json({ error: 'invalid username or password' })
    }

    const user = records[0]
    const passwordCorrect = await bcrypt.compare(password, user.Password_Hash__c)

    if (!passwordCorrect) {
      return res.status(401).json({ error: 'invalid username or password' })
    }

    const userForToken = {
      username: user.Username__c,
      id: user.Id
    }

    const token = jwt.sign(userForToken, process.env.SECRET, { expiresIn: '1h' })

    res.status(200).send({ token, username: user.Username__c, name: user.Name__c })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Login failed' })
  }
})

module.exports = loginRouter
