const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");

const adminRoutes = require("./routes/adminRoutes");

const studentRoutes = require("./routes/studentRoutes");

const teacherRoutes = require("./routes/teacherRoutes");

const marksRoutes = require("./routes/marksRoutes");

const studentMarksRoutes = require("./routes/studentMarksRoutes");

const connectDB = require("./config/db");

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/admin", studentRoutes);
app.use("/api/teacher", teacherRoutes);
app.use("/api/teacher", marksRoutes);
app.use("/api/student", studentMarksRoutes);
// Test route
app.get("/", (req, res) => {
    res.send("GradeHub API is running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});