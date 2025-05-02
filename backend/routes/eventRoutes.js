const express = require("express");
const {submitEvent, editSubmittedEvent} = require("../controllers/submitEventController");
const {verifyToken, verifyOrganizer} = require("../middlewares/auth");
const {trackEventViews} = require("../middlewares/viewsTracker");
const {
  getEventDetails,
  getEventsByCategory,
  getTimelineEvents,
  getTrendingEvents,
  
} = require("../controllers/eventController");
const upload = require("../middlewares/upload");
const router = express.Router();

// Event submission route (protected)
router.post("/submit", verifyToken, verifyOrganizer, upload.fields([{ name: "logo" }, { name: "verificationDoc" }, {name: "sponsorLogos"}]), submitEvent);
router.put("/edit/:eventId", verifyToken, verifyOrganizer, upload.fields([{ name: "logo" }, { name: "verificationDoc" }, { name: "sponsorLogos" }]), editSubmittedEvent);

// Définition des routes
router.get('/timeline', getTimelineEvents);  // Sera accessible via /events/timeline
router.get('/trending', getTrendingEvents);  // Sera accessible via /events/trending
router.get('/category/:category', getEventsByCategory);
router.get('/:id', getEventDetails);

module.exports = router;