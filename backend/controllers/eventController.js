const mongoose = require("mongoose");
const Event = require("../models/Event");
const EventOrganizer = require('../models/EventOrganizer');
const getEventDetails = async (req, res) => {
    const { id } = req.params;

    // Vérifie si l'ID est un ObjectId valide
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: "Invalid event ID format" });
    }

    try {
        const event = await Event.findById(id)
            .populate('organizerId', 'organizationName email logo');

        if (!event) {
            return res.status(404).json({ error: "Événement non trouvé" });
        }

        res.json(event);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Fonction getEventsByCategory
const getEventsByCategory = async (req, res) => {
    const { category } = req.params;
    
    try {
        const events = await Event.find({ 
            category: category,
            status: "approved" 
        }).populate('organizerId', 'organizationName logo');

        res.json({ success: true, data: events });
    } catch (error) {
        res.status(500).json({ success: false, error: "Erreur serveur" });
    }
};


// Déclaration de la fonction

const getApprovedEventsForAdmin = async (req, res) => {
  try {
    const { category } = req.query;
    
    // Construction du filtre
    const filter = { status: 'approved' };
    if (category) filter.category = { $regex: new RegExp(category, 'i') };

    // Requête MongoDB
    const events = await Event.find(filter)
      .populate('organizerId', 'organizationName email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: events.length,
      data: events.map(event => ({
        id: event._id,
        name: event.eventName,
        category: event.category,
        status: event.status,
        organizer: event.organizerId,
        createdAt: event.createdAt,
        startDate: event.startDate,
        endDate: event.endDate
      }))
    });

  } catch (error) {
    console.error("[ADMIN] Error fetching approved events:", error);
    res.status(500).json({
      success: false,
      error: "Server error",
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

const getPendingEventsForAdmin = async (req, res) => {
  try {
    const { category } = req.query;
    
    // Construction du filtre
    const filter = { status: 'pending' };
    if (category) filter.category = { $regex: new RegExp(category, 'i') };

    // Requête MongoDB
    const events = await Event.find(filter)
      .populate('organizerId', 'organizationName email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: events.length,
      data: events.map(event => ({
        id: event._id,
        name: event.eventName,
        category: event.category,
        status: event.status,
        organizer: event.organizerId,
        createdAt: event.createdAt,
        startDate: event.startDate,
        endDate: event.endDate,
        description: event.description,
        location: event.location
      }))
    });

  } catch (error) {
    console.error("[ADMIN] Error fetching pending events:", error);
    res.status(500).json({
      success: false,
      error: "Server error",
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};
// Déclaration de la fonction

const getTimelineEvents = async (req, res) => {
    try {
      // 1. Récupère les événements approuvés et futurs, triés par date
      const events = await Event.find({
        status: "approved",
        $or: [
          { startDate: { $gte: new Date() } },  // Événements pas encore commencés
          { 
            startDate: { $lte: new Date() },    // Événements en cours
            endDate: { $gte: new Date() }
          }
        ]
      })
      .populate('organizerId', 'organizationName logo')
      .sort({ startDate: 1 })  // 1 = ordre chronologique
      .lean();
  
      // 2. Formate la réponse pour le frontend
      const timelineEvents = events.map(event => ({
        id: event._id,
        title: event.eventName,
        category: event.category,
        date: event.startDate,
        endDate: event.endDate,
        location: event.locationType,
        organizer: event.organizerId?.organizationName,
        logo: event.organizerId?.logo,
        image: event.eventImage,
        status: new Date() > event.endDate ? 'Terminé' : 
               new Date() >= event.startDate ? 'En cours' : 'À venir'
      }));
  
      // 3. Envoie la réponse
      res.json({
        success: true,
        currentDate: new Date().toISOString(),
        count: timelineEvents.length,
        events: timelineEvents
      });
  
    } catch (error) {
      console.error('[TIMELINE ERROR]', error);
      res.status(500).json({
        success: false,
        error: "Erreur de chargement de la timeline"
      });
    }
  };

// 2. Nouvelles fonctions CRUD pour l'organisateur


const createEvent = async (req, res) => {
  try {
      const eventData = {
          ...req.body,
          organizerId: req.user.id,
          status: "pending"
      };

      if (new Date(eventData.endDate) < new Date(eventData.startDate)) {
          return res.status(400).json({ 
              success: false, 
              error: "La date de fin doit être après la date de début" 
          });
      }

      const newEvent = new Event(eventData);
      await newEvent.save();

      res.status(201).json({
          success: true,
          message: "Événement créé avec succès",
          data: newEvent
      });
  } catch (error) {
      res.status(500).json({
          success: false,
          error: error.message
      });
  }
};

const getOrganizerEvents = async (req, res) => {
  try {
      const events = await Event.find({ organizerId: req.user.id })
                              .sort({ createdAt: -1 });

      res.status(200).json({
          success: true,
          count: events.length,
          data: events
      });
  } catch (error) {
      res.status(500).json({
          success: false,
          error: error.message
      });
  }
};

const updateEvent = async (req, res) => {
  try {
      const { id } = req.params;
      const updates = req.body;

      const restrictedFields = ['status', 'organizerId'];
      const hasRestrictedField = Object.keys(updates).some(field => 
          restrictedFields.includes(field)
      );
      if (hasRestrictedField) {
          return res.status(403).json({
              success: false,
              error: "Vous ne pouvez pas modifier certains champs"
          });
      }
      const event = await Event.findOneAndUpdate(
          { _id: id, organizerId: req.user.id },
          updates,
          { new: true, runValidators: true }
      );

      if (!event) {
          return res.status(404).json({ 
              success: false, 
              error: "Événement non trouvé ou non autorisé" 
          });
      }

      res.status(200).json({
          success: true,
          message: "Événement mis à jour",
          data: event
      });
  } catch (error) {
      res.status(500).json({
          success: false,
          error: error.message
      });
  }
};

const deleteEvent = async (req, res) => {
  try {
      const { id } = req.params;

      // 1. Supprimer l'événement s'il appartient à l'organisateur connecté
      const event = await Event.findOneAndDelete({ 
          _id: id, 
          organizerId: req.user.id 
      });

      if (!event) {
          return res.status(404).json({ 
              success: false, 
              error: "Événement non trouvé ou non autorisé" 
          });
      }

      // 2. Décrémenter le compteur de l'organisateur
      try {
          await EventOrganizer.findByIdAndUpdate(
              req.user.id,
              { $inc: { eventCount: -1 } }
          );
      } catch (organizerError) {
          console.error("Erreur lors de la décrémentation de l'organisateur :", organizerError);
          // On continue même si l'update échoue
      }

      // 3. Répondre avec succès
      res.status(200).json({
          success: true,
          message: "Événement supprimé avec succès"
      });

  } catch (error) {
      res.status(500).json({
          success: false,
          error: error.message
      });
  }
};

const getTrendingEvents = async (req, res) => {
  try {
    // Récupérer les 6 événements avec le plus de vues
    const trendingEvents = await Event.find()
      .populate('organizerId', 'organizationName logo') // Obtenir le logo et nom de l'organisateur
      .sort({ views: -1 })
      .limit(6)
      .lean();
    
    // Formatage des dates et heures
    const formatDate = (date) => {
      if (!date) return '';
      const d = new Date(date);
      const day = d.getDate();
      const month = d.toLocaleString('en', { month: 'short' }).toUpperCase();
      return `${day} ${month}`;
    };
    
    const formatTime = (date) => {
      if (!date) return '';
      const d = new Date(date);
      const hours = d.getHours().toString().padStart(2, '0');
      const minutes = d.getMinutes().toString().padStart(2, '0');
      return `${hours}:${minutes}`;
    };

    // Format correspondant exactement au design montré
    const formattedEvents = trendingEvents.map(event => ({
      name: event.eventName,
      logo: event.logo, // Logo de l'événement
      organizerLogo: event.organizerId.logo, // Logo de l'organisateur
      organizerName: event.organizerId.organizationName, // Nom de l'organisateur
      registrationsDeadline: formatDate(event.deadline),
      dateRange: `Oct ${new Date(event.startDate).getDate()} - Oct ${new Date(event.endDate).getDate()}`, // Format "Oct 20 - Oct 22"
      timeRange: `${formatTime(event.startDate)} - ${formatTime(event.endDate)}`,
      location: event.locationType === "Onsite" ? `ESTIN, ${event.city || ""}` : "Online",
      price: event.cost === "Paid" ? `${event.amount} DZD` : "Free",
    }));
    
    res.status(200).json(formattedEvents);
    
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};
// 3. Export final avec toutes les fonctions
module.exports = {
  getEventDetails,
  getEventsByCategory,
  getPendingEventsForAdmin,
  getApprovedEventsForAdmin,
  getTimelineEvents,
  createEvent,
  getOrganizerEvents,
  updateEvent,
  deleteEvent,
  getTrendingEvents
};