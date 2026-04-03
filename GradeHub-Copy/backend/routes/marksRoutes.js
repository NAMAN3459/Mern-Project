const express = require("express");
const router = express.Router();

const { uploadMarks } = require("../controllers/marksController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// TEACHER → UPLOAD MARKS
router.post(
  "/upload-marks",
  protect,
  authorizeRoles("teacher"),
  uploadMarks
);

module.exports = router;