const express = require("express");
const router = express.Router();
const authControllers = require("../controllers/auth.controllers");
const { protect } = require("../middleware/auth");
const wrapAsync = require("../utils/wrapAsync");

router.post("/register", wrapAsync(authControllers.register));
router.post("/login", wrapAsync(authControllers.login));
router.get("/me", protect, authControllers.getCurrentUser);

module.exports = router;
