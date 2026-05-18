const User = require("../models/User");
const { publicUser } = require("../utils/tokens");

const getUsers = async (req, res) => {
  const { role } = req.query;
  if (role !== "doctor" && !["admin", "receptionist"].includes(req.user.role)) {
    return res.status(403).json({ message: "You do not have permission for this action" });
  }

  const filter = role ? { role } : {};
  const users = await User.find(filter).sort({ createdAt: -1 });
  res.json(users);
};

const createUser = async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(publicUser(user));
};

const updateUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  Object.assign(user, req.body);
  await user.save();
  res.json(publicUser(user));
};

module.exports = {
  getUsers,
  createUser,
  updateUser,
};
