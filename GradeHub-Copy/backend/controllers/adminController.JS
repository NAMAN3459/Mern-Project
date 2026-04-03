const User = require("../models/user");
const bcrypt = require("bcryptjs");

// ADMIN → CREATE TEACHER
const createTeacher = async (req, res) => {
    try {

        const { name, collegeId, password } = req.body;

        // check if teacher already exists
        const existingTeacher = await User.findOne({ collegeId });

        if (existingTeacher) {
            return res.status(400).json({
                message: "Teacher already exists"
            });
        }

        // hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // create teacher
        const teacher = new User({
            name,
            collegeId,
            password: hashedPassword,
            role: "teacher"
        });

        await teacher.save();

        res.status(201).json({
            message: "Teacher account created successfully",
            teacher
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { createTeacher };