const express = require("express");
const router = express.Router();

const { getStudentsByClass } = require("../controllers/teacherController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// TEACHER → VIEW STUDENTS OF A CLASS
router.get(
  "/students/:className",
  protect,
  authorizeRoles("teacher"),
  getStudentsByClass
);

module.exports = router;