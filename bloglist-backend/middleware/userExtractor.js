// middleware/userExtractor.js
const jwt = require('jsonwebtoken')
const jsforce = require('jsforce')

// Salesforce connection (می‌توان آن را در config جدا کرد)
const conn = new jsforce.Connection({
  loginUrl: process.env.SF_LOGIN_URL
})
conn.login(process.env.SF_USERNAME, process.env.SF_PASSWORD + process.env.SF_TOKEN, (err, userInfo) => {
  if (err) {
    console.error('Salesforce login error:', err)
  } else {
    console.log('Connected to Salesforce as user:', userInfo.id)
  }
})

const userExtractor = async (req, res, next) => {
  if (!req.token) {
    return res.status(401).json({ error: 'token missing' })
  }

  let decodedToken
  try {
    decodedToken = jwt.verify(req.token, process.env.SECRET)
  } catch {
    return res.status(401).json({ error: 'token invalid' })
  }

  if (!decodedToken.id) {
    return res.status(401).json({ error: 'token invalid' })
  }

  try {
    // Query user from Salesforce using the ID from token
    const records = await conn.sobject('User__c')
      .find({ Id: decodedToken.id }, ['Id', 'Username__c', 'Name__c'])
      .execute()

    if (!records || records.length === 0) {
      return res.status(401).json({ error: 'user not found' })
    }

    req.user = records[0]
    next()
  } catch (err) {
    console.error('Salesforce query error:', err)
    res.status(500).json({ error: 'Salesforce query failed' })
  }
}

module.exports = userExtractor
