const express = require("express");
const router = express.Router();

const { createTeacher } = require("../controllers/adminController.JS");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// ADMIN → CREATE TEACHER
router.post("/create-teacher", protect, authorizeRoles("admin"), createTeacher);

module.exports = router;