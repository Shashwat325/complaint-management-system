# Complaint Management System

A full-stack web application for managing complaints with role-based access control, built with Node.js, Express, MongoDB, and React.js.

## Tech Stack

**Backend:**
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs for password hashing
- express-validator for input validation
- Swagger UI for API documentation

**Frontend:**
- React.js
- Axios for API calls
- React Router DOM for navigation

## Features

- User registration and login with JWT authentication
- Role-based access control (user vs admin)
- Users can file and view their own complaints
- Admin can view all complaints, update status and delete complaints
- Complaint status progression (pending → in-progress → completed)
- Status is strictly one way, completed complaints cannot be reopened
- Input validation and error handling
- API documentation with Swagger

## Project Structure

```
LOGIN BACKEND/
  src/
    config/
      db.js
    models/
      User.js
      Complaint.js
    routes/
      auth.js
      complaints.js
    controllers/
      authController.js
      complaintController.js
    middleware/
      authMiddleware.js
      roleMiddleware.js
    docs/
      swagger.js
  frontend/
    src/
      pages/
        Login.js
        Register.js
        Dashboard.js
        AdminPanel.js
      utils/
        api.js
      App.js
  server.js
  .env
  .gitignore
  README.md
```

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB Atlas account

### Backend Setup

1. Clone the repository
```
git clone https://github.com/yourusername/your-repo-name.git
```

2. Go to root folder and install dependencies
```
npm install
```

3. Create a `.env` file in root folder
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

4. Start the backend server
```
node server.js
```

Backend runs on `http://localhost:5000`

### Frontend Setup

1. Go to frontend folder
```
cd frontend
```

2. Install dependencies
```
npm install
```

3. Start the frontend
```
npm start
```

Frontend runs on `http://localhost:3000`

## API Endpoints

### Auth Routes
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | /api/auth/register | Register a new user | Public |
| POST | /api/auth/login | Login a user | Public |

### Complaint Routes
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | /api/complaints | File a complaint | User |
| GET | /api/complaints/my | Get my complaints | User |
| GET | /api/complaints/:id | Get single complaint | Owner/Admin |
| GET | /api/complaints | Get all complaints | Admin |
| PUT | /api/complaints/:id/status | Update complaint status | Admin |
| DELETE | /api/complaints/:id | Delete complaint | Admin |

## Status Progression Rules

Complaint status can only move forward:
```
pending → in-progress → completed
```
- Admin can move pending to in-progress
- Admin can move in-progress to completed
- Completed complaints cannot be changed

## API Documentation

Swagger documentation available at:
```
http://localhost:5000/api/docs
```

## Security

- Passwords are hashed using bcryptjs before saving to database
- JWT tokens expire after 7 days
- Protected routes require valid JWT token
- Role based middleware prevents unauthorized access
- Input sanitization and validation on all routes

## Scalability

- Modular project structure allows easy addition of new modules
- REST API is stateless making horizontal scaling straightforward
- MongoDB scales well with large datasets using indexing
- Can be containerized using Docker for deployment
- Redis can be added for token caching and session management
- Load balancing can be implemented using Nginx
- Can be broken into microservices as the application grows