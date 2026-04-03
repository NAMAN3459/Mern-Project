const Marks = require("../models/marks");

// TEACHER → UPLOAD MARKS
const uploadMarks = async (req, res) => {
    try {

        const { studentId, subject, assignmentMarks, labMarks } = req.body;

const marks = new Marks({
  studentId,
  subject,
  assignmentMarks,
  labMarks,
  teacherId: req.user ? req.user._id : null
});

        await marks.save();

        res.status(201).json({
            message: "Marks uploaded successfully",
            marks
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { uploadMarks };