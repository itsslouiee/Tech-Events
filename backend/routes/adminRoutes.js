const express = require("express");
const router = express.Router();
const { verifyToken, verifyAdmin } = require('../middlewares/auth');
const { approveEvent, rejectEvent } = require("../controllers/adminController");
const { getEventDetails } = require("../controllers/eventController");
const { login } = require('../controllers/adminAuthController');
const { getPendingEventsForAdmin } = require("../controllers/eventController");
const {getApprovedEventsForAdmin } = require("../controllers/eventController");
// admin auth routes
router.post('/login', login);
router.get("/Pending-events", verifyToken, verifyAdmin, getPendingEventsForAdmin);// Liste tous pour admin
router.get("/Approved-events", verifyToken, verifyAdmin, getApprovedEventsForAdmin);// Liste tous pour admin
router.get('/events/:id', getEventDetails); // Détail par ID pr tt l monde 
// 🟢 Définition des routes
router.post('/approve-Event', verifyToken, verifyAdmin, approveEvent);
router.post('/reject-Event', verifyToken, verifyAdmin, rejectEvent);
module.exports = router; // 
