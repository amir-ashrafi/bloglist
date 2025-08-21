## 📁 Project Structure
```md
├── controllers/       # Express route handlers
│   ├── blogs.js
│   ├── users.js
│   └── login.js
├── models/            # Mongoose schemas and models
│   ├── blog.js
│   └── user.js
├── utils/             # Helpers, middleware, configuration
│   ├── list_helper.js
│   ├── config.js
├── tests/             # Jest & SuperTest test files
│   ├── blog_api.test.js
│   ├── list_helper.test.js
│   └── user_api.test.js
├── middleware/             # middleware
│   ├── tokenExtractor.js
│   ├── userExtractor.js
├── app.js             # Express application setup
├── index.js           # Server entry point
├── package-lock.json   
├── package.json
└── README.md          # This documentation
Environment Variables
Create a .env file at the project root with the following:

the code env
```
## Environment Variables

Create a `.env` file in the project root with the following keys:

```dotenv
MONGODB_URI=your_production_db_uri
TEST_MONGODB_URI=your_test_db_uri
PORT=3003
SECRET=your_jwt_secret ```