const jsforce = require('jsforce')

const SF_LOGIN_URL = process.env.SF_LOGIN_URL
const SF_USERNAME = process.env.SF_USERNAME
const SF_PASSWORD = process.env.SF_PASSWORD
const SF_TOKEN = process.env.SF_TOKEN

const conn = new jsforce.Connection({ loginUrl: SF_LOGIN_URL })

async function login() {
  try {
    await conn.login(SF_USERNAME, SF_PASSWORD + SF_TOKEN)
    console.log('✅ Connected to Salesforce')
  } catch (err) {
    console.error('❌ Salesforce login error:', err)
  }
}

module.exports = { conn, login }
