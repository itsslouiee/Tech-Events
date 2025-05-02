const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cloudinary = require('../config/cloudinary');
const Organizer = require('../models/EventOrganizer');
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Basic validation
    if (!email || !password) {
      return res.status(400).json({ error: 'Please provide both email and password'});
    }

    // Check if organizer exists
    const organizer = await Organizer.findOne({ email });
    if (!organizer) {
      return res.status(400).json({ error: 'Organizer not found' });
    }

    // Check if organizer is approved
    if (organizer.status !== "approved") {
       return res.status(403).json({ error: "Your account is not approved yet." });
    }
   
    // Compare the password with the hashed stored password
    const isCorrect = await bcrypt.compare(password, organizer.password);
    if (!isCorrect) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    // Generating access token
    const token = jwt.sign(
      { id: organizer.id, role: organizer.role},
      process.env.JWT_SECRET_KEY,
      { expiresIn: '1d' } // Token expires in 1 day
    );

    // Setting the token in the cookies
    res.cookie("accessToken", token, {
      httpOnly: true,
      sameSite: "Strict",
      maxAge: 24 * 60 * 60 * 1000 // 1 day in milliseconds
    });

    // Send response with the token
    res.status(200).json({
      message: 'Login successful',
      token,
      organizer: {
        id: organizer.id,
        name: organizer.name,
        email: organizer.email,
      },
    });

  } catch (error) {
    res.status(500).json({ error: 'An error occurred. Please try again.', message:error.message });
  }
}; 
module.exports = { login};