const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");

// STUDENT DASHBOARD
const studentDashboard = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      student: req.user.id,
    }).populate("course");

    res.json({
      totalCourses: enrollments.length,
      courses: enrollments,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PROFESSOR DASHBOARD
const professorDashboard = async (req, res) => {
  try {
    const courses = await Course.find({
      professor: req.user.id,
    });

    const courseIds = courses.map((c) => c._id);

    const enrollments = await Enrollment.find({
      course: { $in: courseIds },
    }).populate("student course");

    res.json({
      totalCourses: courses.length,
      totalStudents: enrollments.length,
      courses,
      enrollments,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ADMIN DASHBOARD
const adminDashboard = async (req, res) => {
  try {
    const users = await require("../models/User").countDocuments();
    const courses = await Course.countDocuments();
    const enrollments = await Enrollment.countDocuments();

    res.json({
      users,
      courses,
      enrollments,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  studentDashboard,
  professorDashboard,
  adminDashboard,
};