const mongoose = require('mongoose');
const {deleteFromCloudinary} = require("../utils/uploadHelper");
const Event = require("../models/Event");

const deleteSubmittedEvent = async (req, res) => {
    try {
        const { eventId } = req.params;
        
        // Vérification renforcée de l'authentification
        if (!req.user) {
            console.error("Erreur: Aucun utilisateur dans la requête");
            return res.status(401).json({
                success: false,
                message: "Authentification requise"
            });
        }

        // Gestion des différents formats d'ID
        const organizerId = req.user._id || req.user.id;
        if (!organizerId) {
            console.error("Erreur: ID organisateur manquant dans le token");
            return res.status(401).json({
                success: false,
                message: "Token invalide: ID utilisateur manquant"
            });
        }

        console.log("Tentative de suppression:", { 
            eventId, 
            organizerId: organizerId.toString() 
        });

        // Validation des ObjectId
        if (!mongoose.Types.ObjectId.isValid(eventId) || !mongoose.Types.ObjectId.isValid(organizerId)) {
            return res.status(400).json({
                success: false,
                message: "Format d'ID invalide"
            });
        }

        const eventObjectId = new mongoose.Types.ObjectId(eventId);
        const organizerObjectId = new mongoose.Types.ObjectId(organizerId);

        // Recherche de l'événement avec vérification du propriétaire
        const event = await Event.findOne({
            _id: eventObjectId,
            organizerId: organizerObjectId
        });

        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Événement non trouvé ou non autorisé"
            });
        }

        // Vérification du statut
        if (event.status !== "pending") {
            return res.status(403).json({
                success: false,
                message: "Suppression autorisée seulement pour les événements 'pending'"
            });
        }

        // Nettoyage from  Cloudinary 
if (deletedEvent.media?.length > 0) {
  try {
      const mediaDeletions = deletedEvent.media.map(mediaItem => {
          if (mediaItem.public_id) {
              return deleteFromCloudinary(mediaItem.public_id)
                 .catch(e => console.error(`Échec suppression ${mediaItem.type}:`, e));
          }
          return Promise.resolve();
      });

      await Promise.all(mediaDeletions);
      
      console.log(`Suppression réussie - ${deletedEvent.media.length} médias sur Cloudinary`, {
          types: deletedEvent.media.map(m => m.type), // 'image' ou 'pdf'
          ids: deletedEvent.media.map(m => m.public_id)
      });

  } catch (cloudinaryError) {
      console.error("Erreur partielle Cloudinary:", cloudinaryError);
  }
}
        // Réponse de succès
        return res.status(200).json({
            success: true,
            message: "Événement supprimé avec succès",
            deletedEventId: deletedEvent._id
        });

    } catch (error) {
        console.error("Erreur complète:", error);
        
        // Gestion spécifique des erreurs MongoDB
        if (error instanceof mongoose.Error.CastError) {
            return res.status(400).json({
                success: false,
                message: "Format d'ID invalide"
            });
        }

        // Réponse d'erreur générique
        return res.status(500).json({
            success: false,
            message: "Erreur lors de la suppression"
        });
    }
    // Suppression avec vérification
    const deletedEvent = await Event.findOneAndDelete({
        _id: eventObjectId,
        organizerId: organizerObjectId,
        status: "pending"
    });

    if (!deletedEvent) {
        throw new Error("La suppression a échoué sans erreur détectée");
    }
};

module.exports = { deleteSubmittedEvent };