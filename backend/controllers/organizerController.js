const EventOrganizer = require("../models/EventOrganizer");
const Event = require("../models/Event");
const cloudinary = require("../config/cloudinary");
const { uploadToCloudinary } = require("../utils/uploadHelper");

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
