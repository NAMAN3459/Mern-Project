const Marks = require("../models/marks");
const Student = require("../models/student");

// STUDENT → VIEW THEIR MARKS
const getMyMarks = async (req, res) => {
    try {

        const collegeId = req.user.collegeId;

        const student = await Student.findOne({ collegeId });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const marks = await Marks.find({ studentId: student._id });

        res.json({
            marks
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { getMyMarks };