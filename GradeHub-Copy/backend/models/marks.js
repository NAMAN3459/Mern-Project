const mongoose = require("mongoose");

const marksSchema = new mongoose.Schema({
    
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
        required: true
    },

    subject: {
        type: String,
        required: true
    },

    assignmentMarks: {
        type: Number,
        required: true
    },

    labMarks: {
        type: Number,
        required: true
    },

    teacherId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model("Marks", marksSchema);