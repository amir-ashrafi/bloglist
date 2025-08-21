// models/blog.js (Salesforce/Apex version)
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

// Wrapper functions for Blog operations
const Blog = {
  create: async (blogData) => {
    return await conn.sobject('Blog__c').create(blogData)
  },

  findAll: async () => {
    return await conn.sobject('Blog__c')
      .select('Id, Title__c, Author__c, Url__c, Likes__c, User__c, Comments__c')
      .execute()
  },

  findById: async (id) => {
    const records = await conn.sobject('Blog__c')
      .find({ Id: id })
      .execute()
    return records[0] || null
  },

  update: async (id, blogData) => {
    return await conn.sobject('Blog__c').update({ Id: id, ...blogData })
  },

  delete: async (id) => {
    return await conn.sobject('Blog__c').destroy(id)
  }
}

module.exports = Blog
