const Organizer = require('../models/EventOrganizer');
const Event = require('../models/Event');

// getting 5 organizers with most views
const trendingOrganizers = async (req, res) => {
  try {
    const trendingOrganizers = await Organizer.find({ status: 'approved' })
      .sort({ views: -1 })
      .limit(5)
      .select('organizationName logo views eventCount')
      .lean();

    return res.status(200).json({
      success: true,
      trendingOrganizers 
    });
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Could not fetch trending organizers'
    });
  }
};

// see all organizers list with sorting option (Alph name, event count, views)
const seeAllOrganizers = async (req, res) => {
  try {
    const { sortBy = 'name' } = req.query; // Default: alphabetical
    
    // Define sorting options
    const sortOptions = {
      name: { organizationName: 1 },       // A-Z
      views: { views: -1 },                // Highest views first
      events: { eventCount: -1 },          // Highest nbr of events first
    };

    // Validate sortBy input
    const isValidSort = Object.keys(sortOptions).includes(sortBy);
    const sortCriteria = isValidSort ? sortOptions[sortBy] : sortOptions.name;

    const allOrganizers = await Organizer.find({ status: 'approved' })
      .sort(sortCriteria)
      .select('organizationName logo views eventCount')
      .lean();

    return res.status(200).json({
      success: true,
      sortBy,
      organizers: allOrganizers,
    });
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Could not fetch organizers',
    });
  }
};

//Most popular
const trendingEvents = async (req, res) => {
  try {
    const trendingEvents = await Event.find({ status: 'approved' })
      .populate('organizerId', 'logo')
      .sort({ views: -1 })
      .limit(6)
      .select('eventName logo deadline locationType city prizes')
      .lean();

    //processing
    const formattedEvents = trendingEvents.map(event => ({
      name: event.eventName,
      eventLogo: event.logo, // Event logo
      organizerLogo: event.organizerId?.logo || null, // Organizer logo
      deadline: event.deadline, // Raw date (frontend formats)
      location: event.locationType === "Online" ? "Online" : event.city, // "Online" or city
      prize: event.prizes[0] || null, // First prize only
    }));

    res.status(200).json({
      success: true,
      trendingEvents: formattedEvents
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch events'
    });
  }
};

//Latest events 
const latestEvents = async (req, res) => {
  try {
    // 1. Fetch approved events with future deadlines, sorted by deadline
    const events = await Event.find({ 
      status: "approved",
      deadline: { $gte: new Date() } // Only events with open registration
    })
    .populate('organizerId', 'logo') // Only organizer logo
    .sort({ deadline: 1 }) // Soonest deadline first
    .select('eventName logo deadline locationType city prizes') // ONLY these fields
    .lean();

    // 2. Minimal response format
    const upcomingEvents = events.map(event => ({
      name: event.eventName,
      eventLogo: event.logo,
      organizerLogo: event.organizerId?.logo || null,
      deadline: event.deadline, //frontend will handle the formats
      location: event.locationType === "Online" ? "Online" : event.city,
      prize: event.prizes[0] || null // First prize only
    }));

    // 3. Send response
    res.json({
      success: true,
      events: upcomingEvents
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Failed to load upcoming events"
    });
  }
};
module.exports = { trendingOrganizers, trendingEvents, latestEvents, seeAllOrganizers};