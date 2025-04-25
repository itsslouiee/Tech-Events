const Organizer = require('../models/EventOrganizer');

// getting 5 organizers with most views
const trendingOrganizers = async (req, res) => {
  try {
    const trendingOrganizers = await Organizer.find({ status: 'approved' })
      .sort({ views: -1 })
      .limit(5)
      .select('organizationName logo views eventCount')
      .lean();

      // mapping 
    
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
module.exports = { trendingOrganizers};