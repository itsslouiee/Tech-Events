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
    .select('eventName description startDate endDate location thumbnail category');

    // 4. Construction de la réponse
    const response = {
      success: true,
      data: {
        organizerInfo: {
          organizationName: organizer.organizationName,
          logo: organizer.logo,
          description: organizer.description,
          location: organizer.location,
          createdAt: organizer.createdAt
        },
        events: events.map(event => ({
          name: event.eventName,
          description: event.description,
          dates: `${event.startDate.toLocaleDateString()} - ${event.endDate.toLocaleDateString()}`,
          location: event.location,
          image: event.thumbnail,
          category: event.category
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



   