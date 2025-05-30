const mongoose = require('mongoose');
const EventOrganizer = require("../models/EventOrganizer");
const Event = require("../models/Event");
const cloudinary = require("../config/cloudinary");
const { uploadToCloudinary } = require("../utils/uploadHelper");


// i think we should do get about and get intro separated?
exports.getOrganizerProfile = async (req, res) => {
  try {
    const organizer = await EventOrganizer.findById(req.user.id) // Fix: Changé ici
      .select("-password");

    if (!organizer) {
      return res.status(404).json({ 
        success: false, 
        error: "Organisateur non trouvé" 
      });
    }

    res.json({ success: true, data: organizer });
  } catch (error) {
    console.error(error); // Ajout du log d'erreur
    res.status(500).json({ 
      success: false, 
      error: error.message // Meilleure gestion d'erreur
    });
  }
};

// les visiteur ad wayin le profil n l`organisateur 
// to get the intro part of the profile
exports.getInfoBase = async (req, res) => {
  try {
      // Récupère l'organisateur 
      const organizer = await EventOrganizer.findById(req.params.id)
          .select('organizationName email location logo');

      if (!organizer) {
          return res.status(404).json({ error: "Organisateur non trouvé" });
      }

      
      res.json({
          organizationName: organizer.organizationName,
          email: organizer.email,
          location: organizer.location,
          logo: organizer.logo
      });
  } catch (error) {
      res.status(500).json({ error: error.message });
  }
};

// tagi just ad arr les evnmts n l´organisateur
// posted events 
exports.getEvents = async (req, res) => {
  try {
      const organizerId = req.user.id;

      // For public access, only show approved events
      const events = await Event.find({ 
          organizerId,
          status: "approved"
      })
          .populate('organizerId', 'logo')
          .select('eventName logo startDate deadline location prizes')
          .sort({ startDate: 1 });

      
      const formattedEvents = events.map(event => ({
        _id: event._id,
        eventName: event.eventName,
        startDate: event.startDate,
        startTime: event.startTime || event.startDate,
        image: event.logo,
        locationType: event.locationType || "Physical",
        city: event.city || event.location,
        description: event.description || event.prizes?.join(', ') || "No description available",
        registrationLink: event.eventLink,
        status: event.status || "approved"
      }));

      res.json({
          success: true,
          data: formattedEvents
      });

  } catch (error) {
      res.status(500).json({ 
          success: false, 
          error: "Erreur lors de la récupération des événements" 
      });
  }
};

//get submitted events of the organizer
exports.getOrganizerSubEv = async (req, res) => {
  try {
      // Récupère l'ID de l'organisateur connecté
      const organizerId = req.user.id;

      // Vérifie que l'ID est valide
      if (!mongoose.Types.ObjectId.isValid(organizerId)) {
          return res.status(400).json({ 
              success: false, 
              error: "ID d'organisateur invalide" 
          });
      }

      // Récupère l'organisateur et ses événements
      const organizer = await EventOrganizer.findById(organizerId)
          .select('organizationName email');
      
      const events = await Event.find({ 
          organizerId,
          status: "pending"
      }).select('eventName category status');


      if (!organizer) {
          return res.status(404).json({ 
              success: false, 
              error: "Organisateur non trouvé" 
          });
      }
      const response = {
          organizer: {
              name: organizer.organizationName,
              email: organizer.email
          },
          events: events.map(event => ({
              name: event.eventName,
              category: event.category,
              status: event.status
          }))
      };

      res.json({
          success: true,
          data: response
      });

  } catch (error) {
      res.status(500).json({ 
          success: false, 
          error: error.message 
      });
  }
};

//get about part of the profile
exports.getAboutOrg = async (req, res) => {
  try {
      const organizer = await EventOrganizer.findById(req.params.id)
          .select('description email contacts website socialMedia'); // Remove phone from select since it's in contacts

      if (!organizer) {
          return res.status(404).json({ error: "Organizer not found" });
      }

      // Format the response to ensure phone number is properly accessible
      res.json({
          description: organizer.description,
          email: organizer.email,
          phone: organizer.contacts?.phone, // Get phone from contacts object
          website: organizer.website,
          socialMedia: organizer.socialMedia
      });

  } catch (error) {
      res.status(500).json({ error: error.message });
  }
};


exports.editIntro = async (req, res) => {
  try {
    const updates = req.body;
    const allowedUpdates = ["organizationName", "contacts", "location"];
    const isValidUpdate = Object.keys(updates).every(field => allowedUpdates.includes(field));
    const organizer = await EventOrganizer.findByIdAndUpdate(
      req.user.id,
      updates,
      { new: true, runValidators: true }
    ).select("-password");

    res.json({ 
      success: true, 
      message: "Intro edited",
      data: organizer 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: "fail to edit Intro" 
    });
  }
};
//

exports.editAbout = async (req, res) => {
  try {
    const updates = req.body;
    const allowedUpdates = ["description", "contacts", "website", "socialMedia"];
    const isValidUpdate = Object.keys(updates).every(field => allowedUpdates.includes(field));
    const organizer = await EventOrganizer.findByIdAndUpdate(
      req.user.id,
      updates,
      { new: true, runValidators: true }
    ).select("-password");

    res.json({ 
      success: true, 
      message: "about edited",
      data: organizer 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: "fail to edit about" 
    });
  }
};

exports.editOrgLogo = async (req, res) => {
  try {
    
    // Check if file exists in request
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No logo file uploaded'
      });
    }
    
    // Validate image type
    const isImage = req.file.mimetype.startsWith('image/'); 
    if (!isImage) {
      return res.status(400).json({
        success: false,
        error: 'Only image files are allowed'
      });
    }
    
    // Upload to cloud storage
    const logoUrl = await uploadToCloudinary(req.file, "TechEvents/Orglogos", "image");
    
    // Update organizer in DB
    const organizer = await EventOrganizer.findByIdAndUpdate(
      req.user.id,
      { logo: logoUrl },
      { new: true }
    );
    
    // Return success response
    return res.status(200).json({
      success: true,
      data: { logo: logoUrl },
      message: 'Logo updated successfully'
    });
    
  } catch (err) {
    console.error('Error in editOrgLogo:', err);
    
    // Check if error is related to authentication
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Not authenticated',
        message: 'Please log in to update your logo'
      });
    }
    
    // Check if error is from Cloudinary
    if (err.message && err.message.includes('Failed to upload file')) {
      return res.status(500).json({
        success: false,
        error: 'Cloudinary upload failed',
        message: 'Failed to upload logo to Cloudinary. Please try again.'
      });
    }
    
    // Check if error is from MongoDB
    if (err.name === 'MongoError') {
      return res.status(500).json({
        success: false,
        error: 'Database error',
        message: 'Failed to update logo in database. Please try again.'
      });
    }
    
    return res.status(500).json({ 
      success: false, 
      error: 'Error changing logo', 
      message: err.message 
    });
  }
};

exports.deleteOrganizerProfile = async (req, res) => {
  try {
    await EventOrganizer.findByIdAndDelete(req.user.id); // Fix: Changé ici
    await Event.deleteMany({ organizerId: req.user.id });

    res.json({ 
      success: true, 
      message: "Compte organisateur supprimé" 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
};

// les visiteur ad wayin le profil n l`organisateur 
exports.getPublicOrganizerProfile = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Validation de l'ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ 
        success: false,
        error: "ID d'organisateur invalide" 
      });
    }
    // 2. Récupération de l'organisateur approuvé
    const organizer = await EventOrganizer.findOne({
      _id: id,
      status: 'approved'
    })
    .select('-password -verificationDoc -otp -__v')
    .lean();

    if (!organizer) {
      return res.status(404).json({ 
        success: false,
        error: "Organisateur non trouvé ou non approuvé" 
      });
    }

    // 3. Récupération de TOUS les événements approuvés (nouveaux + anciens)
    const events = await Event.find({ 
      organizerId: id,
      status: "approved"
    })
    .sort({ createdAt: -1 }) // Du plus récent au plus ancien
    .select('eventName description startDate endDate locationType city thumbnail category logo');

    // 4. Construction de la réponse
    const response = {
      success: true,
      data: {
        organizerInfo: {
          organizationName: organizer.organizationName,
          logo: organizer.logo,
          description: organizer.description,
          location: organizer.location,
          createdAt: organizer.createdAt,
          email: organizer.email,
          contacts: {
            phone: organizer.contacts?.phone,
            email: organizer.contacts?.email
          },
          website: organizer.website,
          socialMedia: {
            facebook: organizer.socialMedia?.facebook,
            instagram: organizer.socialMedia?.instagram,
            linkedin: organizer.socialMedia?.linkedin
          }
        },
        events: events.map(event => ({
          _id: event._id,
          name: event.eventName,
          description: event.description,
          dates: `${event.startDate.toLocaleDateString()} - ${event.endDate.toLocaleDateString()}`,
          location: event.locationType === "Online" ? "Online Event" : event.city || "Location not specified",
          image: event.logo,
          category: event.category,
          logo: event.logo,
          // Preserve all event fields that might contain image URLs
          ...event.toObject()
        }))
      }
    };

    res.status(200).json(response);

  } catch (error) {
    console.error("Erreur:", error);
    res.status(500).json({
      success: false,
      error: "Erreur serveur"
    });
  }
};



   