const express = require('express');
const router = express.Router();
const {verifyToken, verifyOrganizer} = require('../middlewares/auth');
const {signup, login, logout, verifyEmail} = require('../controllers/organizerAuthController');
const {changePassword } = require("../controllers/passwordController");
const {getOrganizerProfile, editIntro, editAbout, editOrgLogo, deleteOrganizerProfile} = require("../controllers/organizerController");
const upload = require('../middlewares/upload'); // Importing multer setup
const {getEventDetails, getOrganizerEvents, getEventsByCategory, deleteEvent} = require("../controllers/eventController");


//we got 18 fcts related to the organizer profile (but in seperated routes)

// AUTH
router.post('/signup', upload.single('verificationDoc'), signup);
router.get('/verify-email', verifyEmail);
router.post('/login', login);
router.post('/logout', verifyToken, verifyOrganizer, logout);

//Change password 
router.put('/changepassword',verifyToken, verifyOrganizer, changePassword);

// geting the profile info
router.get("/profile", verifyToken, verifyOrganizer, getOrganizerProfile);

// getting posted events
router.get("/events", verifyToken, verifyOrganizer, getOrganizerEvents);

// getting event details
router.get('/event/:id', getEventDetails);

// edit routes
router.put("/profile/intro", verifyToken, verifyOrganizer, editIntro);
router.put("/profile/about", verifyToken, verifyOrganizer, editAbout);
router.put("/profile/logo", verifyToken, verifyOrganizer, upload.single('logo'), editOrgLogo);

// delete profile 
router.delete("/delete/my-profile", verifyToken, verifyOrganizer, deleteOrganizerProfile);

//Delete posted events (the only allowed function)
router.delete("/event/:id", verifyToken, verifyOrganizer, deleteEvent);



// we dont know if we should add it 
router.get('/category/:category', getEventsByCategory);


module.exports = router;