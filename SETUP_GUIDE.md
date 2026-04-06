# MERN Stack Setup & Running Guide

## 📋 Project Structure

Your project is now a complete MERN (MongoDB, Express, React, Node.js) stack:

```
academic-insights-hub/
├── frontend/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API integration
│   │   └── pages/           # Page components
│   ├── package.json
│   └── vite.config.ts
│
└── backend/                  # Node + Express backend
    ├── config/
    │   └── db.js            # MongoDB connection
    ├── models/
    │   └── User.js          # User schema
    ├── controllers/
    │   └── userController.js # Business logic
    ├── routes/
    │   └── userRoutes.js    # API endpoints
    ├── server.js            # Main server file
    ├── .env                 # Environment variables
    └── package.json
```

---

## 🚀 Quick Start (Running Both Frontend & Backend)

### Terminal 1: Start Backend

```bash
cd backend
npm run dev
```

**Expected Output:**
```
🚀 Server started successfully
📡 Server running on http://localhost:5000
📚 API Documentation:
   GET  /api/users       - Get all users
   POST /api/users       - Create new user
   GET  /api/users/:id   - Get user by ID
   PUT  /api/users/:id   - Update user
   DELETE /api/users/:id - Delete user
```

### Terminal 2: Start Frontend

```bash
cd frontend
npm run dev
```

**Expected Output:**
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  press h + enter to show help
```

### Access Your Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/ (returns API status)

---

## 🔧 Configuration

### Backend Environment Variables

File: `backend/.env`

```env
# MongoDB Connection String
MONGO_URI=mongodb+srv://Chowz:chow123@cluster0.lpkvrqj.mongodb.net/?appName=Cluster0

# Server Port
PORT=5000

# Environment Mode
NODE_ENV=development
```

**To update MongoDB connection:**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create/select your cluster
3. Click "Connect" → "Drivers"
4. Copy the connection string
5. Replace `<username>`, `<password>`, and database name
6. Update `MONGO_URI` in `.env`

### Frontend Environment Variables (Optional)

Create `frontend/.env.local`:

```env
VITE_API_URL=http://localhost:5000
```

---

## 📡 API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users` | Get all users |
| POST | `/users` | Create new user |
| GET | `/users/:id` | Get user by ID |
| PUT | `/users/:id` | Update user |
| DELETE | `/users/:id` | Delete user |

---

## 🔌 Frontend Integration

### Setup API Service

1. **Install axios in frontend:**
   ```bash
   cd frontend
   npm install axios
   ```

2. **Use the API service in your components:**

   ```typescript
   // In your component file
   import { getUsers, createUser } from '@/services/api';
   
   // Fetch users
   const response = await getUsers();
   const users = response.data;
   
   // Create user
   const newUser = await createUser({
     name: 'John Doe',
     email: 'john@example.com',
     role: 'student',
     department: 'CS'
   });
   ```

3. **See example component:**
   - Path: `frontend/src/components/UserManagement.tsx`
   - Shows complete CRUD operations pattern

---

## 🧪 Testing Backend with cURL or Postman

### Create User
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "role": "teacher",
    "department": "Mathematics"
  }'
```

### Get All Users
```bash
curl http://localhost:5000/api/users
```

### Get User by ID
```bash
curl http://localhost:5000/api/users/[USER_ID]
```

### Update User
```bash
curl -X PUT http://localhost:5000/api/users/[USER_ID] \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Name",
    "role": "teacher"
  }'
```

### Delete User
```bash
curl -X DELETE http://localhost:5000/api/users/[USER_ID]
```

---

## 🛠️ Development Commands

### Backend Commands

```bash
# Install dependencies
npm install

# Start development server with hot reload
npm run dev

# Start production server
npm start
```

### Frontend Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🐛 Troubleshooting

### Issue: Connection Refused (Backend)
**Solution:**
- Check MongoDB URI in `.env`
- Verify MongoDB cluster is active
- Check network access in MongoDB Atlas

### Issue: CORS Error
**Solution:**
- Backend CORS is already configured
- Ensure frontend runs on `localhost:5173`
- Check backend running on `localhost:5000`

### Issue: Port Already in Use

**For Windows:**
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
taskkill /PID [PID] /F
```

**For macOS/Linux:**
```bash
# Find and kill process using port 5000
lsof -ti:5000 | xargs kill -9
```

### Issue: Nodemon Not Found
**Solution:**
```bash
cd backend
npm install
npm run dev
```

---

## 📦 Deployment

### Backend Deployment (Heroku/Railway/Render)

1. **Prepare `.env` for production:**
   ```env
   MONGO_URI=your_production_mongodb_uri
   NODE_ENV=production
   PORT=5000
   ```

2. **Deploy:**
   - Push to Git
   - Connect to hosting platform
   - Platform automatically runs `npm install` and `npm start`

### Frontend Deployment (Vercel/Netlify)

1. **Update API URL in `.env.production`:**
   ```env
   VITE_API_URL=https://your-backend-domain.com
   ```

2. **Deploy:**
   - Push to Git
   - Connect to hosting platform
   - Platform builds and deploys automatically

---

## 📚 Key Features Implemented

✅ **Backend:**
- Express.js server
- MongoDB with Mongoose
- CORS enabled for frontend
- Error handling & logging
- Validation & sanitization
- RESTful API design
- Production-ready code structure

✅ **Frontend Integration:**
- Axios API service
- Global request/response interceptors
- Error handling
- Example component with CRUD operations
- Proper Tailwind CSS styling

---

## 💡 Next Steps

1. **Test the API:**
   - Start backend: `npm run dev` (in backend folder)
   - Start frontend: `npm run dev` (in frontend folder)
   - Try creating/fetching users

2. **Integrate into your pages:**
   - Import `useEffect`, `useState` in your components
   - Use API service functions
   - Display user data

3. **Add authentication:**
   - Add JWT tokens
   - Create login endpoint
   - Store token in localStorage

4. **Add more features:**
   - Student grades/marks
   - Teacher assignments
   - Attendance tracking
   - Dashboards

---

## 📖 Documentation

- **Backend README:** `backend/README.md`
- **API Examples:** `backend/README.md` (API Endpoints section)
- **Example Component:** `frontend/src/components/UserManagement.tsx`
- **API Service:** `frontend/src/services/api.js`

---

## ✨ Production Readiness Checklist

- ✅ Error handling
- ✅ CORS configuration
- ✅ Environment variables
- ✅ Console logging
- ✅ Input validation
- ✅ Code comments
- ✅ Separation of concerns
- ✅ Database connection handling

---

## 🆘 Need Help?

Check the README files:
- Backend details: `backend/README.md`
- Additional setup: This file

For issues, verify:
1. Node.js and npm installed
2. MongoDB cluster is active
3. Environment variables set correctly
4. No port conflicts (5000, 5173)
5. Network connectivity

---

Happy coding! 🎉
