const jwt = require("jsonwebtoken");
const User = require("../models/User");

async function protect(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : req.query.token;
    if (!token) return res.status(401).json({ message: "Authentication required" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "clinic-dev-secret");
    const user = await User.findById(decoded.id);
    if (!user || !user.isActive) return res.status(401).json({ message: "User not found" });

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
}

function allowRoles(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "You do not have permission for this action" });
    }
    next();
  };
}

function requireFeature(feature) {
  return (req, res, next) => {
    const plan = req.user.subscriptionPlan || "free";
    const matrix = {
      ai: plan === "pro" || req.user.role === "doctor" || req.user.role === "admin",
      advancedAnalytics: plan === "pro" || req.user.role === "admin",
    };
    if (!matrix[feature]) return res.status(402).json({ message: "Upgrade to Pro to use this feature" });
    next();
  };
}

module.exports = { protect, allowRoles, requireFeature };
