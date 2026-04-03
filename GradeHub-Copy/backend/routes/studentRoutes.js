const express = require("express");
const router = express.Router();

const { addStudent } = require("../controllers/studentController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// ADMIN → ADD STUDENT
router.post("/add-student", protect, authorizeRoles("admin"), addStudent);

module.exports = router;