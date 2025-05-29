const multer = require('multer');

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg'];
    const fileType = file.type || file.mimetype;
    
    if (allowedTypes.includes(fileType)) {
      cb(null, true);
    } else {
      cb(new Error('Only PNG, JPG, and JPEG images are allowed'), false);
    }
  }
});

module.exports = upload;
