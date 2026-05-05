/* auth.middlware.js
 *
 * This file contains middleware code.
 *
 * meaning every auth related actions like, authentication, authorization,
 * login, registration, crud operations are handled through this component.
 */

const jwt = require("jsonwebtoken");

const jwt_secret = process.env.JWT_SECRET;
const jwt_expiry = process.env.JWT_EXPIRY || "24h";

if (!jwt_secret) {
  throw new Error("[ERROR] JWT_SECRET not defined in environment variables");
}

function authenticate(req, res, next) {
  const auth_header = req.headers['authorization'];
  const token = auth_header && auth_header.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, jwt_secret);
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token expired." });
    }
    if (err.name === "JsonWebTokenError") {
      return res.status(401).json({ message: "Invalid token." });
    }
    console.error("[ERROR] authenticate:", err.message);
    return res.status(403).json({ message: "Authentication failed." });
  }
}

function authorize(roles = []) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "User not authorized." });
    }

    if (roles.length && !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Insufficient permissions" });
    }

    next();
  }
}

module.exports = {
  authenticate,
  authorize
};
