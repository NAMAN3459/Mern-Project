const Student = require("../models/student");

// TEACHER → GET STUDENTS BY CLASS
const getStudentsByClass = async (req, res) => {
    try {

        const { className } = req.params;

        const students = await Student.find({ className });

        if (students.length === 0) {
            return res.status(404).json({
                message: "No students found in this class"
            });
        }

        res.json({
            students
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { getStudentsByClass };