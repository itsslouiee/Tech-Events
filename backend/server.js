const express = require("express");
const cors = require("cors");
const connectDB = require('./config/db');
const app = express();
const adminRoutes = require("./routes/adminRoutes");
const eventRoutes = require("./routes/eventRoutes");
const organizerRoutes = require("./routes/organizerRoutes"); 
const organizerEventRoutes = require('./routes/organizerEventRoutes');
const PORT = process.env.PORT || 5000;
require("dotenv").config();

// Database Connection
connectDB();

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(express.json());


app.use("/admin", adminRoutes);       // http://localhost:5000/admin/...(wagi i postman mi ara xedmaGh yis)
app.use("/events", eventRoutes);     // http://localhost:5000/events/...
app.use("/organizer", organizerRoutes); // http://localhost:5000/organizer/...
app.use('/organizer/events', organizerEventRoutes);

// Ajoutez ce middleware APRÈS vos routes
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    error: process.env.NODE_ENV === 'development' ? err.message : 'Server error' 
  });
});

// Test Route
app.get("/", (req, res) => {
  res.send("TechEvents API is working!");
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});