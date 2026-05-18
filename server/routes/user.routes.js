const express = require("express");
const router = express.Router();
const userControllers = require("../controllers/user.controllers");
const { protect, allowRoles } = require("../middleware/auth");
const wrapAsync = require("../utils/wrapAsync");

router
  .route("/")
  .get(protect, wrapAsync(userControllers.getUsers))
  .post(protect, allowRoles("admin"), wrapAsync(userControllers.createUser));

router.patch("/:id", protect, allowRoles("admin"), wrapAsync(userControllers.updateUser));

module.exports = router;
