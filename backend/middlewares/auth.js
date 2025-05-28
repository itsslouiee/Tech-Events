// we call this middleware in protected routes
const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      error: "Access denied. No token provided.",
      code: "NO_TOKEN",
    });
  }

  try {
    const token = authHeader.replace("Bearer ", "");
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        error: "Your session has expired. Please login again.",
        code: "TOKEN_EXPIRED",
      });
    }
    return res.status(401).json({
      error: "Invalid token. Please login again.",
      code: "INVALID_TOKEN",
    });
  }
};

const verifyAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({
      error: "Access denied. Admin privileges required.",
      code: "ADMIN_REQUIRED",
    });
  }
  next();
};

const verifyOrganizer = (req, res, next) => {
  if (!req.user || req.user.role !== "organizer") {
    return res.status(403).json({
      error: "Access denied. Organizer privileges required.",
      code: "ORGANIZER_REQUIRED",
    });
  }
  next();
};

module.exports = {
  verifyToken,
  verifyAdmin,
  verifyOrganizer,
};
