# Bloglist Project (Salesforce Integration)

This project is an ongoing implementation of the **Bloglist application** from the Fullstack Open course, extended with **Salesforce integration** using **Apex**.  

## 🚀 Current Status
The project is **in progress** and not fully completed yet.  
Some of the data handling is being refactored to work directly with **Salesforce** instead of a traditional database.  

## 🔧 Technologies Used
- **Node.js** with Express (Backend)
- **Salesforce Apex** (for custom logic and data handling)
- **JWT Authentication**
- REST APIs tested with **Postman**

## 📌 Features (Work in Progress)
- User login & authentication
- Blog creation and management
- Salesforce-powered data storage (via Apex)
- Token-based request validation

## 📂 Project Structure
- `controllers/` → route handlers (blogs, users, login)  
- `middleware/` → `tokenExtractor`, `userExtractor`  
- `app.js` → main Express app  
- `.env` → environment variables (Salesforce credentials, JWT secret, etc.)

## 📝 Notes
- The project is still under development.  
- Some endpoints may not yet be fully functional while Salesforce integration is completed.  

---
💡 Next steps: Finalize Salesforce queries and Apex classes for full CRUD operations.
