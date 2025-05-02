const express = require('express');
const router = express.Router();
const { verifyToken, verifyOrganizer } = require('../middlewares/auth');
const { login } = require('../controllers/organizerAuthController');
const { deleteSubmittedEvent } = require("../controllers/submitEventController");
// Remove this problematic line:
// const { protectOrganizer } = require("../middleware/auth")
const upload = require('../middlewares/upload');
const { 
  getOrganizerProfile,
  editIntro,
  editAbout,
  editOrgLogo,
  deleteOrganizerProfile,
  getPublicOrganizerProfile 
} = require("../controllers/organizerController");

// Routes protégées
router.get("/profile", verifyToken, verifyOrganizer, getOrganizerProfile);
router.put("/profile/intro", verifyToken, verifyOrganizer, editIntro);
router.put("/profile/about", verifyToken, verifyOrganizer, editAbout);
router.put("/profile/logo", verifyToken, verifyOrganizer, upload.single('logo'), editOrgLogo);
router.delete("/profile", verifyToken, verifyOrganizer, deleteOrganizerProfile);
router.delete("/:eventId", verifyToken, verifyOrganizer, deleteSubmittedEvent);

  
// Route de login (non protégée)
router.post('/login', login);
router.get("/public/:id", getPublicOrganizerProfile);

module.exports = router;