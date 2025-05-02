const express = require('express');
const router = express.Router();
const {verifyToken, verifyOrganizer} = require('../middlewares/auth');
const {trackOrganizerViews} = require("../middlewares/viewsTracker");
const {signup, login, logout, verifyEmail} = require('../controllers/organizerAuthController');
const {changePassword } = require("../controllers/passwordController");
const { deleteSubmittedEvent } = require("../controllers/submitEventController");
const { 
  getOrganizerProfile,
  editIntro,
  editAbout,
  editOrgLogo,
  deleteOrganizerProfile,
  getPublicOrganizerProfile 
} = require("../controllers/organizerController");
const upload = require('../middlewares/upload'); // Importing multer setup

// AUTH
router.post('/signup', upload.single('verificationDoc'), signup);
router.get('/verify-email', verifyEmail);
router.post('/login', login);
router.post('/logout', verifyToken, verifyOrganizer, logout);

//Change password 
router.put('/changepassword',verifyToken, verifyOrganizer, changePassword);

// Routes protégées
router.get("/profile", verifyToken, verifyOrganizer, getOrganizerProfile);
router.put("/profile/intro", verifyToken, verifyOrganizer, editIntro);
router.put("/profile/about", verifyToken, verifyOrganizer, editAbout);
router.put("/profile/logo", verifyToken, verifyOrganizer, upload.single('logo'), editOrgLogo);
router.delete("/profile", verifyToken, verifyOrganizer, deleteOrganizerProfile);
router.delete("/:eventId", verifyToken, verifyOrganizer, deleteSubmittedEvent);
router.get("/public/:id", getPublicOrganizerProfile);

module.exports = router;