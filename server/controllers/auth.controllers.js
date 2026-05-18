const User = require("../models/User");
const Patient = require("../models/Patient");
const { signToken, publicUser } = require("../utils/tokens");

const register = async (req, res) => {
  const { name, email, password, age, gender, contact } = req.body;
  const role = "patient";
  if (!name || !email || !password) return res.status(400).json({ message: "Name, email and password are required" });

  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: "Email already registered" });

  const user = await User.create({ name, email, password, role });
  if (role === "patient") {
    await Patient.create({
      user: user._id,
      name,
      age: age || 18,
      gender: gender || "other",
      contact: contact || "Not provided",
      createdBy: user._id,
    });
  }

  res.status(201).json({ user: publicUser(user), token: signToken(user) });
};

const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "Email and password are required" });

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.comparePassword(password))) return res.status(401).json({ message: "Invalid credentials" });

  res.json({ user: publicUser(user), token: signToken(user) });
};

const getCurrentUser = (req, res) => {
  res.json({ user: publicUser(req.user) });
};

module.exports = {
  register,
  login,
  getCurrentUser,
};
