import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";

/**
 * Backend Server for Academic Insights Hub
 * MERN Stack Application
 */

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// ==================== MIDDLEWARE ====================

// CORS Configuration - Allow frontend to access backend
const corsOptions = {
  origin: [
    "http://localhost:5173", // Vite dev server
    "http://localhost:3000",  // Alternative frontend port
    "http://127.0.0.1:5173",
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));

// Parse incoming JSON requests
app.use(express.json());

// Parse URL encoded bodies
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// ==================== DATABASE CONNECTION ====================

// Connect to MongoDB
connectDB();

// ==================== ROUTES ====================

// Health check route
app.get("/", (req, res) => {
  res.json({
    message: "✓ API is running successfully",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use("/api/users", userRoutes);

// ==================== ERROR HANDLING ====================

// 404 Not Found Handler
app.use((req, res) => {
  console.warn(`✗ 404 Not Found: ${req.method} ${req.path}`);
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.path,
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("✗ Error:", err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
});

// ==================== SERVER STARTUP ====================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`\n🚀 Server started successfully`);
  console.log(`📡 Server running on http://localhost:${PORT}`);
  console.log(`📚 API Documentation:`);
  console.log(`   GET  /api/users       - Get all users`);
  console.log(`   POST /api/users       - Create new user`);
  console.log(`   GET  /api/users/:id   - Get user by ID`);
  console.log(`   PUT  /api/users/:id   - Update user`);
  console.log(`   DELETE /api/users/:id - Delete user`);
  console.log(`\n`);
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
  console.error("✗ Unhandled Rejection:", err);
  process.exit(1);
});
