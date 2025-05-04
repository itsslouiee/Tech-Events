const express = require("express");
const router = express.Router();
const {verifyToken, verifyOrganizer} = require("../middlewares/auth");
const upload = require("../middlewares/upload");
const {trackEventViews} = require("../middlewares/viewsTracker");
const {submitEvent, editSubmittedEvent, cancelSubmittedEvent} = require("../controllers/submitEventController");
const {getEventDetails, getEventsByCategory} = require("../controllers/eventController");


// Event submission route (protected)
router.post("/submit", verifyToken, verifyOrganizer, upload.fields([{ name: "logo" }, { name: "verificationDoc" }, {name: "sponsorLogos"}]), submitEvent);
router.put("/edit/:eventId", verifyToken, verifyOrganizer, upload.fields([{ name: "logo" }, { name: "verificationDoc" }, { name: "sponsorLogos" }]), editSubmittedEvent);
router.delete("/:eventId", verifyToken, verifyOrganizer, cancelSubmittedEvent);

router.get('/category/:category', getEventsByCategory);
router.get('/:id', getEventDetails);

module.exports = router;