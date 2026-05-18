const path = require("path");

const uploadFile = (req, res) => {
  if (!req.file) return res.status(400).json({ message: "File is required" });
  res.status(201).json({
    filename: req.file.filename,
    url: `/uploads/${req.file.filename}`,
    mimetype: req.file.mimetype,
    size: req.file.size,
  });
};

const getUploadedFile = (req, res) => {
  res.sendFile(path.resolve("server/uploads", req.params.filename));
};

module.exports = {
  uploadFile,
  getUploadedFile,
};
