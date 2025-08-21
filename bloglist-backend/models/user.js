// models/user.js (Salesforce/Apex version)
const jsforce = require('jsforce')

// Salesforce connection (می‌توانید آن را در config جدا کنید)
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

// Wrapper functions for User operations
const User = {
  create: async (userData) => {
    return await conn.sobject('User__c').create(userData)
  },

  findAll: async () => {
    return await conn.sobject('User__c')
      .select('Id, Username__c, Name__c, Blogs__c') // Blogs__c می‌تواند Text یا Lookup باشد
      .execute()
  },

  findById: async (id) => {
    const records = await conn.sobject('User__c').find({ Id: id }).execute()
    return records[0] || null
  },

  findByUsername: async (username) => {
    const records = await conn.sobject('User__c').find({ Username__c: username }).execute()
    return records[0] || null
  },

  update: async (id, userData) => {
    return await conn.sobject('User__c').update({ Id: id, ...userData })
  },

  delete: async (id) => {
    return await conn.sobject('User__c').destroy(id)
  }
}

module.exports = User
