const express = require('express');
const router = express.Router();
const {verifyToken, verifyOrganizer} = require('../middlewares/auth');
const {signup, login, logout, verifyEmail} = require('../controllers/organizerAuthController');
const {sendOtp, verifyOtp, resetPassword, resendOtp, changePassword } = require("../controllers/passwordController");
const {getOrganizerProfile, getInfoBase, getOrganizerSubEv, getAboutOrg, editIntro, editAbout, editOrgLogo, deleteOrganizerProfile} = require("../controllers/organizerController");
const upload = require('../middlewares/upload'); // Importing multer setup
const {getEventDetails, getOrganizerEvents, deleteEvent, getEvents} = require("../controllers/eventController");


//we got 18 fcts related to the organizer profile (but in seperated routes)

// AUTH
router.post('/signup', upload.single('verificationDoc'), signup);
router.get('/verify-email', verifyEmail);
router.post('/login', login);
router.post('/logout', verifyToken, verifyOrganizer, logout);

// Organizer password reset routes
router.post('/sendotp', sendOtp);
router.post('/verify-otp', verifyOtp);
router.post('/resetpassword', resetPassword);
router.post('/resendotp', resendOtp);

//Change password 
router.put('/changepassword',verifyToken, verifyOrganizer, changePassword);

// getting the profile info (old fct)
router.get("/profile", verifyToken, verifyOrganizer, getOrganizerProfile);

// get profile fcts separated (new fct)
router.get('/:id/info-base',getInfoBase); 
router.get('/:id/events',getOrganizerEvents);
// Public routes
router.get('/public/organizer/:id/events', getOrganizerEvents);
router.get('/public/organizer/:id/about', getAboutOrg);
router.get('/public/organizer/:id', getOrganizerProfile);

// Private routes
router.get('/:id/events', getOrganizerEvents);
router.get('/:id/about', getAboutOrg);
router.get('/profile/submitted-events', verifyToken, verifyOrganizer, getOrganizerSubEv);
router.get('/public/:id', getOrganizerProfile);
router.get('/public/:id/events', getOrganizerEvents);

// getting posted events
router.get("/events", verifyToken, verifyOrganizer, getOrganizerEvents);

// getting event details
router.get('/event/:id', getEventDetails);

// edit routes
router.put("/edit/intro", verifyToken, verifyOrganizer, editIntro);
router.put("/edit/about", verifyToken, verifyOrganizer, editAbout);
router.put("/edit/logo", verifyToken, verifyOrganizer, upload.single('logo'), editOrgLogo);

// delete profile 
router.delete("/delete/my-profile", verifyToken, verifyOrganizer, deleteOrganizerProfile);

//Delete posted events (the only allowed function)
router.delete("/event/:id", verifyToken, verifyOrganizer, deleteEvent);


module.exports = router;