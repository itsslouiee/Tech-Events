const cloudinary = require("../config/cloudinary");

const uploadToCloudinary = async (file, folder, resourceType) => {
  try {
    // Validate input
    if (!file || !file.buffer || !file.originalname) {
      throw new Error('Invalid file object provided');
    }

    // Generate unique public ID
    const publicId = `${file.originalname.split(".")[0]}_${Date.now()}`;

    // Configure upload options
    const uploadOptions = {
      resource_type: resourceType,
      folder: folder,
      use_filename: true,
      unique_filename: false,
      overwrite: false,
      public_id: publicId,
      // Add quality optimization
      quality: 'auto',
      // Add format optimization
      fetch_format: 'auto'
    };

    // Upload to Cloudinary
    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(uploadOptions, (error, result) => {
        if (error) {
          console.error('Cloudinary upload error:', error);
          reject(error);
        } else {
          resolve(result);
        }
      });

      // Handle stream errors
      uploadStream.on('error', (error) => {
        console.error('Stream error:', error);
        reject(error);
      });

      // End the stream with the file buffer
      uploadStream.end(file.buffer);
    });

    // Validate result
    if (!result || !result.secure_url) {
      throw new Error('Invalid response from Cloudinary');
    }

    return result.secure_url;
  } catch (error) {
    // Log detailed error information
    console.error('Detailed error in uploadToCloudinary:', {
      error: error.message,
      stack: error.stack,
      file: file ? {
        name: file.originalname,
        size: file.buffer?.length
      } : null,
      cloudinaryConfig: {
        cloudName: process.env.CLOUDINARY_CLOUD_NAME,
        hasApiKey: !!process.env.CLOUDINARY_API_KEY,
        hasApiSecret: !!process.env.CLOUDINARY_API_SECRET
      }
    });

    throw new Error(`Failed to upload file: ${error.message}`);
  }
};

const extractPublicId = (url) => {
  // Check if URL exists and contains cloudinary
  if (!url || !url.includes('cloudinary.com')) return null;
  
  try {
    // Handle URLs with the /upload/ path and version
    const uploadMatch = url.match(/\/upload\/v\d+\/(.*?)(?:\.|$)/);
    if (!uploadMatch || !uploadMatch[1]) return null;
    
    // Return the matched public ID
    return uploadMatch[1];
  } catch (error) {
    console.error("Error extracting Cloudinary public ID:", error);
    return null;
  }
};

const deleteFromCloudinary = async (publicId, resourceType = 'image') => {
  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
  } catch (error) {
    console.error("Failed to delete from Cloudinary:", error);
  }
}

module.exports = {uploadToCloudinary, extractPublicId, deleteFromCloudinary};