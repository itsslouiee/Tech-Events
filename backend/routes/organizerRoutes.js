const express = require('express');
const router = express.Router();
const {verifyToken, verifyOrganizer} = require('../middlewares/auth');
const {trackOrganizerViews} = require("../middlewares/viewsTracker");
const {signup, login, logout, verifyEmail} = require('../controllers/organizerAuthController');
const {changePassword } = require("../controllers/passwordController");
const upload = require('../middlewares/upload'); // Importing multer setup

// AUTH
router.post('/signup', upload.single('verificationDoc'), signup);
router.get('/verify-email', verifyEmail);
router.post('/login', login);
router.post('/logout', verifyToken, verifyOrganizer, logout);

//Change password 
router.put('/changepassword',verifyToken, verifyOrganizer, changePassword);


module.exports = router;
