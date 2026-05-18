const jwt = require("jsonwebtoken");

function signToken(user) {
  return jwt.sign(
    { id: user._id, role: user.role, subscriptionPlan: user.subscriptionPlan },
    process.env.JWT_SECRET || "clinic-dev-secret",
    { expiresIn: "7d" }
  );
}

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    subscriptionPlan: user.subscriptionPlan,
  };
}

module.exports = { signToken, publicUser };
