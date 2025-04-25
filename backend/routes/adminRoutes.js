const express = require('express');
const router = express.Router();
const {verifyToken, verifyAdmin} = require('../middlewares/auth');
const {sendOtp, verifyOtp, resetPassword, resendOtp, changePassword} = require("../controllers/passwordController");
const {login, logout} = require('../controllers/adminAuthController');
const {approveRegistration, rejectRegistration, getPendingRegistrations, getApprovedOrganizers, deleteOrganizer} = require('../controllers/adminApprovalController');

// admin auth routes
router.post('/login', login);
router.post('/logout', logout);

// approve/reject registration routes
router.put('/approve-registration/:organizerId', verifyToken, verifyAdmin, approveRegistration);
router.put('/reject-registration/:organizerId', verifyToken, verifyAdmin, rejectRegistration);

// Fetch "pending" registrations
router.get("/registrations/pending",verifyToken, verifyAdmin, getPendingRegistrations);

// Fetch "approved" organizers
router.get("/organizers/approved",verifyToken, verifyAdmin, getApprovedOrganizers);

// Delete an organizer 
router.delete("/organizer/:organizerId", deleteOrganizer);

//Sending OTP & Reset password
router.post('/sendotp', sendOtp);
router.post('/verify-otp', verifyOtp);
router.post('/resetpassword', resetPassword);
router.post('/resendotp', resendOtp);

//Change password 
router.put('/changepassword',verifyToken, verifyAdmin, changePassword);


module.exports = router;