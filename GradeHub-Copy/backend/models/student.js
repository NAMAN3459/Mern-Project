const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    collegeId: {
        type: String,
        required: true,
        unique: true
    },

    className: {
        type: String,
        required: true
    },

    department: {
        type: String,
        required: true
    },

    semester: {
        type: Number,
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);