const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser"); // Add for cookie handling
const connectDB = require("./config/db"); //importing databse
const cronJobs = require("./utils/cronJobs");
const app = express();
const PORT = process.env.PORT || 5000;
const authRoutes = require("./routes/authRoutes");
const organizerRoutes = require("./routes/organizerRoutes");
const adminRoutes = require("./routes/adminRoutes");
const submitEventRoutes = require("./routes/submitEventRoutes");
const mainRoutes = require("./routes/mainRoutes");
const publicRoutes = require("./routes/publicRoutes");

require("dotenv").config();

// Connecting to Database
connectDB();

// Initialize Cron Jobs
cronJobs();

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser()); // Add cookie parsing
app.use(express.json()); // Parsing JSON data

// CORS configuration
const corsOptions = {
  origin: process.env.FRONTEND_URL || "http://localhost:3000",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "Accept",
    "X-Requested-With",
  ],
  exposedHeaders: ["Set-Cookie"],
  maxAge: 86400, // 24 hours
};

app.use(cors(corsOptions));

//using routes
app.use("/auth", authRoutes);
app.use("/organizer", organizerRoutes);
app.use("/admin", adminRoutes);
app.use("/event", submitEventRoutes);
app.use("/main", mainRoutes);
app.use("/public", publicRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Error:", err);

  // Handle specific error types
  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      error: "Validation Error",
      details: err.message,
    });
  }

  if (err.name === "UnauthorizedError") {
    return res.status(401).json({
      success: false,
      error: "Unauthorized Access",
    });
  }

  // Default error
  res.status(err.status || 500).json({
    success: false,
    error:
      process.env.NODE_ENV === "development" ? err.message : "Server error",
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
});

// Health check route
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "TechEvents API is healthy",
    timestamp: new Date().toISOString(),
  });
});

// Testing the route
app.get("/", (req, res) => {
  res.send("TechEvents API is working!");
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
});
