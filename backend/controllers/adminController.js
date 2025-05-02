const Organizer = require('../models/EventOrganizer');
const Admin = require('../models/Admin');
const sendEmail = require("../utils/sendEmail");
const cloudinary = require("../config/cloudinary");
const {extractPublicId} = require("../utils/uploadHelper");
const {approvalEmailTemplate, rejectionEmailTemplate, deletionEmailTemplate, eventApprovalEmailTemplate, eventRejectionEmailTemplate} = require('../utils/emailTemplate');

//fetch "pending" registrations 
const getPendingRegistrations = async (req, res) => {
    try {
        const pendingOrganizers = await Organizer.find({status: "pending",  verified: true}, 'organizationName email createdAt verificationDoc _id');
        res.status(200).json({ 
            message: 'Registrations fetched successfully',
            count: pendingOrganizers.length, 
            organizers: pendingOrganizers 
        });
    } catch (error) {
        res.status(500).json({ 
            message: "Failed to fetch pending registrations", 
            error: error.message 
        });
    }
};

//fetch "approved" organizers
const getApprovedOrganizers = async (req, res) => {
    try {
        const approvedOrganizers = await Organizer.find({ status: "approved" });
        res.status(200).json({ 
            message: 'Organizers fetched successfully',
            count: approvedOrganizers.length, 
            organizers: approvedOrganizers 
        });
    } catch (error) {
        res.status(500).json({ 
            message: "Failed to fetch approved organizers", 
            error: error.message 
        });
    }
};

//delete an organizer 
const deleteOrganizer = async (req, res) => {
    const { organizerId } = req.params;
    try {
        const organizer = await Organizer.findById(organizerId);
        const emailTemplate = deletionEmailTemplate(organizer.organizationName);
        const email = organizer.email;

        if (organizer.status == 'pending') {
          return res.status(403).json({
            error: "organizer isn't approved."
          });
        }
        // deleting logo from cloudinary
        if (organizer.logo) {
            try {
              const publicId = extractPublicId(organizer.logo);
              if (publicId) {
                await cloudinary.uploader.destroy(publicId);
              }
            } catch (error) {
              console.error("Error deleting existing logo:", error);
            }
        }

        //deleting verification Doc from cloudinary
        if (organizer.verificationDoc) {
            try {
              const publicId = extractPublicId(organizer.verificationDoc);
              if (publicId) {
                await cloudinary.uploader.destroy(publicId);
              }
            } catch (error) {
              console.error("Error deleting existing verification document:", error);
            }
        }

        // Delete the organizer
        await Organizer.findByIdAndDelete(organizerId);

        const emailResponse = await sendEmail(
            email,
            "Account Removed from Platform", 
            emailTemplate
        );
        
        if (emailResponse.success) {
            res.status(200).json({ message: "Organizer deleted successfully and notification email sent." });
        } else {
            res.status(200).json({ 
                message: "Organizer deleted successfully, but notification email failed.", 
                error: emailResponse.error 
            });
        }
    } catch (error) {
        res.status(500).json({ message: "Failed to delete organizer", error: error.message });
    }
};


// Approve Registration
const approveRegistration = async (req, res) => {
    const { organizerId } = req.params;

    try {     
        const organizer = await Organizer.findOne({
            _id: organizerId,
            status: "pending"
        });

        if (!organizer) {
            return res.status(404).json({ message: "Event organizer not found" });
        }
        organizer.status = "approved";
        await organizer.save();

        // Login link (replace with actual frontend login URL)
        const loginLink = `${process.env.FRONTEND_URL}/organizer/login`;

        const emailTemplate = approvalEmailTemplate(organizer.organizationName, loginLink);

        const emailResponse = await sendEmail(
            organizer.email,
            "Registration Approved 🎉", 
            emailTemplate
        );

        if (emailResponse.success) {
            res.status(200).json({ message: "Event organizer approved and email sent." });
        } else {
            res.status(500).json({ message: "Event organizer approved, but email failed.", error: emailResponse.error });
        }
    } catch (error) {
        res.status(500).json({ message: "Approval failed", error: error.message });
    }
};

// Reject Registration
const rejectRegistration = async (req, res) => {
    const { organizerId } = req.params;

    try {
        const organizer = await Organizer.findOne({
            _id: organizerId,
            status: "pending"
        });
        if (!organizer) {
            return res.status(404).json({ message: "Event organizer not found" });
        }

        if (organizer.status !== "pending") {
            return res.status(400).json({ message: "Event organizer is not in pending state" });
        }
        const emailTemplate = rejectionEmailTemplate(organizer.organizationName);
        const email = organizer.email;
        await Organizer.deleteOne({ _id: organizerId });

        const emailResponse = await sendEmail(
            email,
            "Registration Update", 
            emailTemplate
        );

        if (emailResponse.success) {
            res.status(200).json({ message: "Event organizer rejected, deleted and email sent." });
        } else {
            res.status(500).json({ message: "Event organizer rejected, but email failed.", error: emailResponse.error });
        }
    } catch (error) {
        res.status(500).json({ message: "Rejection failed", error: error.message });
    }
};

//fetch all admins
const getAdmins = async (req, res) => {
    try {
        const admins = await Admin.find({}, 'name email profilePic _id');
        
        res.status(200).json({ 
            message: 'Admins fetched successfully',
            count: admins.length, 
            admins: admins 
        });
    } catch (error) {
        res.status(500).json({ 
            message: "Failed to fetch admins", error: error.message });
    }
};


module.exports = { approveRegistration,
 rejectRegistration,
 getPendingRegistrations,
 getApprovedOrganizers, 
 deleteOrganizer,
 getAdmins};



