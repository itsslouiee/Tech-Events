//wagi is3a routes n crud fcts n events pr lorganisateur 
const express = require("express");
const router = express.Router();
const { verifyToken, verifyOrganizer } = require("../middlewares/auth");
const {getOrganizerEvents, //asarnugh pending akd approve 
   deleteEvent
} = require("../controllers/eventController");

// Routes protégées pour les événements de l'organisateur
router.get("/", verifyToken, verifyOrganizer, getOrganizerEvents);
router.delete("/:id", verifyToken, verifyOrganizer, deleteEvent);
module.exports = router;