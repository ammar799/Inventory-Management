const jwt = require("jsonwebtoken");
const User = require("../models/user");

const protect = async(req, res, next) => {
  console.log("=== PROTECT MIDDLEWARE ===");
  console.log("Authorization Header:", req.headers.authorization);
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "Not authorized, no token",
    });
  }

  const token = authHeader.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : authHeader;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);
    next();
  } catch (error) {
    return res.status(401).json({ message: "Not authorized, invalid token" });
  }
};
module.exports = { protect };
