const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");

const {
  upsertProgressLog,
  getProgressLogs,
  getLatestProgressLog,
} = require("../controllers/progressController");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

const uploadDir = path.join(__dirname, "..", "..", "uploads", "progress");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { files: 4, fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image uploads are allowed."));
    }
  },
});

router.use(authMiddleware);
router.get("/", getProgressLogs);
router.get("/latest", getLatestProgressLog);
router.post("/", upload.array("photos", 4), upsertProgressLog);

module.exports = router;
