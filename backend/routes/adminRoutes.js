const express = require('express');
const router = express.Router();
const {verifyToken, verifyAdmin} = require('../middlewares/auth');
const {changePassword} = require("../controllers/passwordController");
const {login, logout} = require('../controllers/adminAuthController');
const { approveEvent, rejectEvent } = require("../controllers/adminController");
const { getEventDetails } = require("../controllers/eventController");
const { getPendingEventsForAdmin } = require("../controllers/eventController");
const {getApprovedEventsForAdmin } = require("../controllers/eventController");
const {approveRegistration, rejectRegistration, getPendingRegistrations, getApprovedOrganizers, deleteOrganizer, getAdmins} = require('../controllers/adminController');

//admin auth routes
router.post('/login', login);
router.post('/logout', verifyToken, verifyAdmin, logout);

//approve/reject registration routes
router.put('/approve-registration/:organizerId', verifyToken, verifyAdmin, approveRegistration);
router.put('/reject-registration/:organizerId', verifyToken, verifyAdmin, rejectRegistration);

//fetch "pending" registrations
router.get("/registrations/pending", verifyToken, verifyAdmin, getPendingRegistrations);

//fetch "approved" organizers
router.get("/organizers/approved", verifyToken, verifyAdmin, getApprovedOrganizers);

//delete an organizer 
router.delete("/organizer/:organizerId", deleteOrganizer);

//fetch all admins
router.get("/admins", verifyToken, verifyAdmin, getAdmins);

//change password 
router.put('/changepassword',verifyToken, verifyAdmin, changePassword);

router.get("/Pending-events", verifyToken, verifyAdmin, getPendingEventsForAdmin);// Liste tous pour admin
router.get("/Approved-events", verifyToken, verifyAdmin, getApprovedEventsForAdmin);// Liste tous pour admin
router.get('/events/:id', getEventDetails); // Détail par ID pr tt l monde 
// 🟢 Définition des routes
router.post('/approve-Event', verifyToken, verifyAdmin, approveEvent);
router.post('/reject-Event', verifyToken, verifyAdmin, rejectEvent);

module.exports = router;
