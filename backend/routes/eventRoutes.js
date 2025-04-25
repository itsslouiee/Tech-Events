const express = require("express");
const {submitEvent, editSubmittedEvent} = require("../controllers/submitEventController");
const {verifyToken, verifyOrganizer} = require("../middlewares/auth");
const {trackEventViews} = require("../middlewares/viewsTracker");
const upload = require("../middlewares/upload");
const router = express.Router();

// Event submission route (protected)
router.post("/submit", verifyToken, verifyOrganizer, upload.fields([{ name: "logo" }, { name: "verificationDoc" }, {name: "sponsorLogos"}]), submitEvent);
router.put("/edit/:eventId", verifyToken, verifyOrganizer, upload.fields([{ name: "logo" }, { name: "verificationDoc" }, { name: "sponsorLogos" }]), editSubmittedEvent);


module.exports = router;
