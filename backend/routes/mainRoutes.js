const express = require('express');
const router = express.Router();
const {trendingOrganizers, getEventsByCategory, getTimelineEvents, getTrendingEvents} = require('../controllers/mainController');

// fetching 5 trending organizers
router.get('/trending-organizers', trendingOrganizers);

module.exports = router;
