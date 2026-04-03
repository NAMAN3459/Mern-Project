const express = require("express");
const router = express.Router();

const { getMyMarks } = require("../controllers/studentMarksController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// STUDENT → VIEW THEIR MARKS
router.get(
  "/my-marks",
  protect,
  authorizeRoles("student"),
  getMyMarks
);

module.exports = router;