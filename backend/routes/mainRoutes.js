const express = require('express');
const router = express.Router();
const {trendingOrganizers, seeAllOrganizers, trendingEvents, latestEvents} = require('../controllers/mainController');

//fetch 6 upcoming events based on deadline (latest)
router.get('/latest-events', latestEvents);

//fetching 5 trending organizers
router.get('/trending-organizers', trendingOrganizers);

//see all organizers
router.get('/organizers/all', seeAllOrganizers);

//fetching 6 trending events
router.get('/trending-events', trendingEvents);


module.exports = router;
