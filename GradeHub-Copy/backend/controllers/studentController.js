const Student = require("../models/student")
const bcrypt = require("bcryptjs");
const User = require("../models/user");
// ADMIN → ADD STUDENT
const addStudent = async (req, res) => {

  try {

    const { name, collegeId, className, department, semester, password } = req.body;

    const existingUser = await User.findOne({ collegeId });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // create login account
    const user = new User({
      name,
      collegeId,
      password: hashedPassword,
      role: "student"
    });

    await user.save();

    // create student record
    const student = new Student({
      name,
      collegeId,
      className,
      department,
      semester
    });

    await student.save();

    res.status(201).json({
      message: "Student added successfully"
    });

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};

module.exports = { addStudent };