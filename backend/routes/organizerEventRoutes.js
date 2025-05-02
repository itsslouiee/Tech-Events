//wagi is3a routes n crud fcts n events pr lorganisateur 
const express = require("express");
const router = express.Router();


const { verifyToken, verifyOrganizer } = require("../middlewares/auth");
const {
    createEvent,
    getOrganizerEvents, //asarnugh pending akd approve 
    updateEvent,
    deleteEvent
} = require("../controllers/eventController");

// Routes protégées pour les événements de l'organisateur
router.post("/", verifyToken, verifyOrganizer, createEvent);
router.get("/", verifyToken, verifyOrganizer, getOrganizerEvents);
router.put("/:id", verifyToken, verifyOrganizer, updateEvent);
router.delete("/:id", verifyToken, verifyOrganizer, deleteEvent);
module.exports = router;