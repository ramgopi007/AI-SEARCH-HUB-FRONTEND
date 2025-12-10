# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.




# Document Intelligence and Knowledge Search Hub

A full-stack MERN application that allows users to upload documents (PDF and TXT), extract content from them, and search through the information using AI-powered question answering. The system responds with meaningful answers backed by document references.

## 🚀 Features

- **User Authentication**: Secure signup and login system with JWT tokens
- **Document Upload**: Support for PDF and TXT file uploads
- **Content Extraction**: Automatic text extraction from uploaded documents
- **Document Management**: View, manage, and delete uploaded documents with status tracking
- **AI-Powered Q&A**: Ask questions about your documents and get intelligent answers
- **Reference System**: Every answer includes supporting references with document excerpts
- **Query History**: View and access previous questions and answers
- **Real-time Status**: Track document processing status (processing, completed, failed)

## 🛠️ Technology Stack

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- JWT for authentication
- Multer for file uploads
- pdf-parse for PDF text extraction
- OpenAI GPT-3.5 for question answering

### Frontend
- React 18
- React Router for navigation
- Axios for API calls
- Context API for state management
- CSS3 for styling

## 📋 Prerequisites

Before running this application, make sure you have:

- Node.js (v14 or higher)
- MongoDB (local or Atlas connection)
- OpenAI API Key (get from https://platform.openai.com/)

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd document-intelligence-hub
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/document-intelligence
JWT_SECRET=your_jwt_secret_key_here_change_in_production
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development
```

**Important Environment Variables:**
- `MONGODB_URI`: Your MongoDB connection string
  - Local: `mongodb://localhost:27017/document-intelligence`
  - MongoDB Atlas: `mongodb+srv://<username>:<password>@cluster.mongodb.net/document-intelligence`
- `JWT_SECRET`: A strong secret key for JWT token generation (use a random string)
- `OPENAI_API_KEY`: Your OpenAI API key from https://platform.openai.com/
- `PORT`: Backend server port (default: 5000)

Start the backend server:

```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal window:

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 📁 Project Structure

### Backend Structure
```
backend/
├── config/
│   └── db.js                 # MongoDB connection
├── middleware/
│   └── auth.js               # JWT authentication middleware
├── models/
│   ├── User.js               # User model
│   ├── Document.js           # Document model
│   └── Query.js              # Query model
├── routes/
│   ├── auth.js               # Authentication routes
│   ├── documents.js          # Document management routes
│   └── queries.js            # Query/search routes
├── utils/
│   ├── pdfParser.js          # PDF/TXT text extraction
│   └── aiService.js          # OpenAI integration
├── uploads/                  # Uploaded files storage
├── .env                      # Environment variables
├── .gitignore
├── package.json
└── server.js                 # Express app entry point
```

### Frontend Structure
```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── Dashboard/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── DocumentList.jsx
│   │   │   └── UploadDocument.jsx
│   │   ├── Chat/
│   │   │   ├── ChatInterface.jsx
│   │   │   └── QueryHistory.jsx
│   │   └── Layout/
│   │       ├── Navbar.jsx
│   │       └── PrivateRoute.jsx
│   ├── services/
│   │   └── api.js            # API service layer
│   ├── context/
│   │   └── AuthContext.jsx   # Authentication context
│   ├── App.jsx
│   ├── App.css
│   ├── index.js
│   └── index.css
├── .env
├── .gitignore
└── package.json
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Documents
- `POST /api/documents/upload` - Upload a document (protected)
- `GET /api/documents` - Get all user documents (protected)
- `GET /api/documents/:id` - Get specific document (protected)
- `DELETE /api/documents/:id` - Delete document (protected)

### Queries
- `POST /api/queries/ask` - Ask a question (protected)
- `GET /api/queries` - Get query history (protected)
- `GET /api/queries/:id` - Get specific query (protected)
- `DELETE /api/queries/:id` - Delete query (protected)

## 💡 Usage Guide

1. **Sign Up**: Create a new account with name, email, and password
2. **Login**: Access your account
3. **Upload Documents**: Upload PDF or TXT files (max 10MB)
4. **Wait for Processing**: Documents are automatically processed to extract text
5. **Ask Questions**: Use the chat interface to ask questions about your documents
6. **View Answers**: Get AI-generated answers with supporting document references
7. **Check History**: Review previous questions and answers

## 🎯 Features in Detail

### Document Processing
- Supports PDF and TXT files
- Maximum file size: 10MB
- Automatic text extraction
- Status tracking (processing, completed, failed)
- Background processing to avoid blocking

### AI Question Answering
- Uses OpenAI GPT-3.5-turbo model
- Searches through all completed documents
- Generates answers based strictly on document content
- Includes relevance scoring for better results
- Provides document excerpts as references

### Security
- JWT-based authentication
- Password hashing with bcrypt
- Protected API routes
- Token expiration (7 days)
- Input validation

## 🚨 Known Limitations

1. **File Size**: Maximum upload size is 10MB per document
2. **File Types**: Only PDF and TXT files are supported
3. **Processing Time**: Large PDFs may take time to process
4. **AI Accuracy**: Answers depend on OpenAI API and document content quality
5. **Search Scope**: Questions are answered only from uploaded documents
6. **Concurrent Processing**: Documents are processed sequentially
7. **Storage**: Files are stored locally (not cloud storage)

## 🔍 Assumptions

- MongoDB is running locally or a valid connection string is provided
- OpenAI API key has sufficient credits
- Users understand the file format requirements
- Internet connection is available for OpenAI API calls
- Node.js and npm are properly installed
- Port 5000 and 3000 are available

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Error:**
```bash
# Check if MongoDB is running
mongod --version
# Start MongoDB service
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

**OpenAI API Error:**
- Verify your API key is correct
- Check API credits at https://platform.openai.com/
- Ensure no rate limits are exceeded

**Port Already in Use:**
```bash
# Change PORT in backend/.env
PORT=5001
```

### Frontend Issues

**API Connection Error:**
- Ensure backend is running
- Check REACT_APP_API_URL in frontend/.env
- Verify CORS settings

**Build Errors:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📝 Development Notes

### Adding New Features
1. Add new models in `backend/models/`
2. Create routes in `backend/routes/`
3. Update API service in `frontend/src/services/api.js`
4. Create React components in appropriate directories

### Testing
- Test authentication flow
- Upload various file types and sizes
- Ask different types of questions
- Test error scenarios

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Your Name

## 🙏 Acknowledgments

- OpenAI for GPT API
- MongoDB for database
- React and Node.js communities