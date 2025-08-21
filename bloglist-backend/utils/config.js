// utils/config.js
require('dotenv').config()

const PORT = process.env.PORT || 3003

// Salesforce connection details
const SF_LOGIN_URL = process.env.SF_LOGIN_URL || 'https://login.salesforce.com'
const SF_USERNAME = process.env.SF_USERNAME
const SF_PASSWORD = process.env.SF_PASSWORD
const SF_TOKEN = process.env.SF_TOKEN // security token

module.exports = {
  PORT,
  SF_LOGIN_URL,
  SF_USERNAME,
  SF_PASSWORD,
  SF_TOKEN
}
