const express = require("express");
const cors = require("cors");
const cookieParser = require('cookie-parser'); // Add for cookie handling
const connectDB = require('./config/db');//importing databse
const cronJobs = require('./utils/cronJobs');
const app = express();
const PORT = process.env.PORT || 5000;
const organizerRoutes = require('./routes/organizerRoutes');
const adminRoutes = require('./routes/adminRoutes');
const eventRoutes = require("./routes/eventRoutes");
const mainRoutes = require("./routes/mainRoutes");

require("dotenv").config();

// Connecting to Database
connectDB();

// Initialize Cron Jobs
cronJobs(); 

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser()); // Add cookie parsing
app.use(express.json()); // Parsing JSON data
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true, // Required for cookies/auth
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allowed methods
  allowedHeaders: ['Content-Type', 'Authorization', 'multipart/form-data'] // Allowed headers
}));
	
//using organizer Auth routes 
app.use("/organizer", organizerRoutes);
app.use("/admin", adminRoutes);
app.use("/event", eventRoutes);
app.use("/main", mainRoutes);

// Testing the route
app.get("/", (req, res) => {
  res.send("TechEvents API is working!");
});


// Start Server
app.listen(PORT, ()=> {
	console.log(`server is running on port ${PORT}`);	
});