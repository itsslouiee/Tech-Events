const express = require("express");
const router = express.Router();
const {
  getEventDetails,
  getEventsByCategory,
  getTimelineEvents,
  getTrendingEvents,
  
} = require("../controllers/eventController");

// 🟢 Définition des routes
router.get('/timeline', getTimelineEvents);  // Sera accessible via /events/timeline
router.get('/trending', getTrendingEvents);  // Sera accessible via /events/trending
router.get('/category/:category', getEventsByCategory);
router.get('/:id', getEventDetails);

module.exports = router;