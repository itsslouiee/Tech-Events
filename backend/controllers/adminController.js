
const mongoose = require('mongoose');
const Event = require('../models/Event');
const EventOrganizer = require('../models/EventOrganizer');
const sendEmail = require('../utils/sendEmail'); // Changez le chemin d'importation pour correspondre à votre fichier existant
const { eventApprovalEmailTemplate, eventRejectionEmailTemplate } = require('../utils/emailTemplate');


// Approuver un événement 
exports.approveEvent = async (req, res) => {
    // Validation de base
    if (!req.body?.id) {
        return res.status(400).json({ 
            success: false,
            error: "L'ID de l'événement est requis" 
        });
    }

    if (!mongoose.Types.ObjectId.isValid(req.body.id)) {
        return res.status(400).json({ 
            success: false,
            error: "Format d'ID invalide" 
        });
    }

    try {
        // 1. Trouver l'événement avec sécurité
        const event = await Event.findById(req.body.id)
            .populate({
                path: 'organizerId',
                select: 'email organizationName',
                model: 'EventOrganizer' // Spécification explicite du modèle
            })
            .lean();

        if (!event) {
            return res.status(404).json({ 
                success: false,
                error: "Événement non trouvé" 
            });
        }

        // 2. Vérifier que l'organisateur existe
        if (!event.organizerId) {
            return res.status(400).json({ 
                success: false,
                error: "Organisateur non trouvé pour cet événement" 
            });
        }

        // 3. Mettre à jour le statut (opération atomique)
        const updatedEvent = await Event.findByIdAndUpdate(
            req.body.id,
            { $set: { status: "approved" } },
            { new: true }
        );

        // 4. Incrémenter le compteur de l'organisateur
        let updatedOrganizer;
        try {
            updatedOrganizer = await EventOrganizer.findByIdAndUpdate(
                event.organizerId._id,
                { $inc: { eventCount: 1 } },
                { new: true }
            );
        } catch (organizerError) {
            console.error("Erreur mise à jour organisateur:", organizerError);
            // On continue même si ça échoue
        }

        // 5. Envoyer l'email (ne pas bloquer si échec)
        try {
            await sendEmail(
                event.organizerId.email,
                `Événement Approuvé: ${event.eventName}`,
                eventApprovalEmailTemplate(event)
            );
        } catch (emailError) {
            console.error("Erreur envoi email:", emailError);
        }

        // Réponse réussie
        return res.json({
            success: true,
            message: "Événement approuvé avec succès",
            event: {
                id: updatedEvent._id,
                name: updatedEvent.eventName,
                status: updatedEvent.status
            },
            organizerUpdated: !!updatedOrganizer
        });

    } catch (error) {
        console.error("ERREUR APPROUVEMENT:", error);
        return res.status(500).json({
            success: false,
            error: "Erreur serveur",
            details: process.env.NODE_ENV === 'development' ? {
                message: error.message,
                stack: error.stack
            } : undefined
        });
    }
};

// Rejeter un événement
exports.rejectEvent = async (req, res) => {
    // Validation
    if (!req.body?.id) {
        return res.status(400).json({ 
            success: false,
            error: "ID requis" 
        });
    }

    if (!mongoose.Types.ObjectId.isValid(req.body.id)) {
        return res.status(400).json({ 
            success: false,
            error: "Format ID invalide" 
        });
    }

    try {
        // 1. Récupérer l'événement avec son organisateur
        const event = await Event.findById(req.body.id)
            .populate({
                path: 'organizerId',
                select: 'email organizationName',
                model: 'EventOrganizer'
            })
            .lean();

        if (!event) {
            return res.status(404).json({ 
                success: false,
                error: "Événement non trouvé" 
            });
        }

        // 2. Envoyer l'email de rejet 
        if (event.organizerId?.email) {
            try {
                await sendEmail(
                    event.organizerId.email,
                    `Événement Rejeté: ${event.eventName}`,
                    eventRejectionEmailTemplate(event)
                );
            } catch (emailError) {
                console.error("Erreur envoi email de rejet:", emailError);
            }
        }

        // 3. Supprimer l’événement
        const result = await Event.deleteOne({ _id: req.body.id });

        if (result.deletedCount === 0) {
            return res.status(404).json({ 
                success: false,
                error: "Événement non trouvé à supprimer" 
            });
        }

        return res.json({ 
            success: true,
            message: "Événement rejeté, email envoyé, et événement supprimé" 
        });

    } catch (error) {
        console.error("ERREUR REJET:", error);
        return res.status(500).json({
            success: false,
            error: "Erreur serveur",
            details: process.env.NODE_ENV === 'development' ? {
                message: error.message,
                stack: error.stack
            } : undefined
        });
    }
};