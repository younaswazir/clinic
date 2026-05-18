const express = require("express");
const router = express.Router();
const multer = require("multer");
const uploadControllers = require("../controllers/upload.controllers");
const { protect } = require("../middleware/auth");

const storage = multer.diskStorage({
  destination: "server/uploads",
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname.replace(/\s+/g, "-")}`),
});
const upload = multer({ storage, limits: { fileSize: 2 * 1024 * 1024 } });

router.post("/", protect, upload.single("file"), uploadControllers.uploadFile);
router.get("/:filename", uploadControllers.getUploadedFile);

module.exports = router;
