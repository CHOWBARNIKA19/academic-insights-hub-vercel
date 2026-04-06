# Academic Insights Hub - Backend

**A complete backend server for the Academic Insights Hub MERN Stack Application**

Built with Node.js, Express.js, and MongoDB (Mongoose)

## Features

✅ RESTful API endpoints  
✅ MongoDB integration with Mongoose  
✅ CORS enabled for frontend connectivity  
✅ Environment variable configuration  
✅ Comprehensive error handling  
✅ Request logging  
✅ Production-ready code structure  
✅ User management system  

---

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

## Installation

### 1. Install Dependencies

```bash
cd backend
npm install
```

This will install:
- **express** - Web framework
- **mongoose** - MongoDB ODM
- **cors** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management
- **nodemon** - Development server with hot reload

### 2. Setup Environment Variables

Create a `.env` file in the backend folder with the following:

```env
# MongoDB Connection URL
MONGO_URI=your_mongodb_connection_string_here

# Server Port (default: 5000)
PORT=5000

# Environment
NODE_ENV=development
```

**Getting MongoDB URI:**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster and database
3. Click "Connect" → "Drivers" → Copy the connection string
4. Replace `<username>`, `<password>`, and database name in the string
5. Paste it into the `.env` file as `MONGO_URI`

---

## Project Structure

```
backend/
├── config/
│   └── db.js              # MongoDB connection configuration
├── models/
│   └── User.js            # User schema and model
├── controllers/
│   └── userController.js  # Business logic for user operations
├── routes/
│   └── userRoutes.js      # API endpoints for users
├── server.js              # Main server file
├── package.json           # Project dependencies
├── .env                   # Environment variables (DO NOT commit)
├── .gitignore            # Git ignore rules
└── README.md             # This file
```

---

## Running the Backend

### Development Mode (with hot reload)

```bash
npm run dev
```

The server will start on `http://localhost:5000` and automatically restart when you save changes.

### Production Mode

```bash
npm start
```

---

## API Endpoints

### Base URL
```
http://localhost:5000/api/users
```

### 1. Get All Users
```
GET /api/users
```

**Response:**
```json
{
  "success": true,
  "message": "Users fetched successfully",
  "count": 2,
  "data": [
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "student",
      "department": "Computer Science",
      "isActive": true,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

### 2. Create a New User
```
POST /api/users
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "role": "teacher",
  "department": "Mathematics"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k2",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "role": "teacher",
    "department": "Mathematics",
    "isActive": true,
    "createdAt": "2024-01-15T11:00:00Z",
    "updatedAt": "2024-01-15T11:00:00Z"
  }
}
```

---

### 3. Get User by ID
```
GET /api/users/:id
```

**Example:**
```
GET /api/users/65a1b2c3d4e5f6g7h8i9j0k1
```

**Response:**
```json
{
  "success": true,
  "message": "User fetched successfully",
  "data": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "department": "Computer Science",
    "isActive": true,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 4. Update User
```
PUT /api/users/:id
Content-Type: application/json
```

**Example:**
```
PUT /api/users/65a1b2c3d4e5f6g7h8i9j0k1
```

**Request Body:**
```json
{
  "name": "John Updated",
  "role": "teacher",
  "department": "Physics"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "name": "John Updated",
    "email": "john@example.com",
    "role": "teacher",
    "department": "Physics",
    "isActive": true,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T11:15:00Z"
  }
}
```

---

### 5. Delete User
```
DELETE /api/users/:id
```

**Example:**
```
DELETE /api/users/65a1b2c3d4e5f6g7h8i9j0k1
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "User deleted successfully",
  "data": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "department": "Computer Science",
    "isActive": true,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T11:15:00Z"
  }
}
```

---

## Connecting Frontend to Backend

### Using Fetch API

```typescript
// Create a new user
const createUser = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'teacher',
        department: 'Mathematics',
      }),
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    const data = await response.json();
    console.log('User created:', data);
  } catch (error) {
    console.error('Error creating user:', error);
  }
};

// Get all users
const fetchUsers = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/users');
    const data = await response.json();
    console.log('Users:', data);
  } catch (error) {
    console.error('Error fetching users:', error);
  }
};
```

### Using Axios

First, install axios in your frontend:

```bash
cd frontend
npm install axios
```

Then use it in your React components:

```typescript
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Get all users
export const getUsers = async () => {
  try {
    const response = await api.get('/users');
    return response.data;
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
};

// Create user
export const createUser = async (userData) => {
  try {
    const response = await api.post('/users', userData);
    return response.data;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};

// Get user by ID
export const getUserById = async (userId) => {
  try {
    const response = await api.get(`/users/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
};

// Update user
export const updateUser = async (userId, userData) => {
  try {
    const response = await api.put(`/users/${userId}`, userData);
    return response.data;
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
};

// Delete user
export const deleteUser = async (userId) => {
  try {
    const response = await api.delete(`/users/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting user:', error);
    throw error;
  }
};
```

### Using in React Component

```typescript
import React, { useState, useEffect } from 'react';
import { getUsers, createUser } from './api'; // Import from your API file

function UserComponent() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch users on component mount
  useEffect(() => {
    const fetchUsersData = async () => {
      setLoading(true);
      try {
        const response = await getUsers();
        setUsers(response.data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsersData();
  }, []);

  // Create new user
  const handleCreateUser = async () => {
    try {
      const newUser = {
        name: 'New Student',
        email: 'student@example.com',
        role: 'student',
        department: 'Engineering',
      };
      const response = await createUser(newUser);
      setUsers([...users, response.data]);
    } catch (error) {
      console.error('Error creating user:', error);
    }
  };

  return (
    <div>
      <h2>Users ({users.length})</h2>
      {loading ? <p>Loading...</p> : (
        <ul>
          {users.map(user => (
            <li key={user._id}>
              {user.name} ({user.email})
            </li>
          ))}
        </ul>
      )}
      <button onClick={handleCreateUser}>Add New User</button>
    </div>
  );
}

export default UserComponent;
```

---

## Error Handling

The API returns standardized error responses:

### 400 Bad Request
```json
{
  "success": false,
  "message": "Invalid user ID format"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "User not found"
}
```

### 409 Conflict
```json
{
  "success": false,
  "message": "User with this email already exists"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Error creating user",
  "error": "Error details here"
}
```

---

## Troubleshooting

### MongoDB Connection Error
- ✓ Check your MONGO_URI in `.env`
- ✓ Verify MongoDB Atlas cluster is active
- ✓ Check IP whitelist in MongoDB Atlas
- ✓ Verify username and password in connection string

### CORS Error
- ✓ Frontend and backend are already configured to work together
- ✓ Make sure backend is running on port 5000
- ✓ Make sure frontend is running on port 5173

### Port Already in Use
```bash
# Kill the process using port 5000
lsof -ti:5000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :5000   # Windows (then taskkill /PID <PID> /F)
```

---

## Production Deployment

### Environment Setup
Before deploying, create a `.env` file with production values:

```env
MONGO_URI=your_production_mongodb_uri
PORT=5000
NODE_ENV=production
```

### Build & Run
```bash
npm install
npm start
```

### Deploy to Services
- **Heroku**: Use `Procfile` with `web: npm start`
- **Railway**: Connect your GitHub repo
- **Render**: Deploy with Node.js environment
- **AWS/DigitalOcean**: Use PM2 or systemd for process management

---

## License

MIT License - feel free to use this for your projects!

---

## Support

For issues or questions, please check the documentation or create an issue in the repository.

Happy coding! 🚀
