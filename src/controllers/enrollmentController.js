const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");

// ENROLL STUDENT IN COURSE
const enrollCourse = async (req, res) => {
  try {
    const studentId = req.user.id;
    const role = req.user.role;
    const courseId = req.params.courseId;

    // ONLY students allowed
    if (role !== "student") {
      return res.status(403).json({
        message: "Only students can enroll",
      });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const already = await Enrollment.findOne({
      student: studentId,
      course: courseId,
    });

    if (already) {
      return res.status(400).json({ message: "Already enrolled" });
    }

    const count = await Enrollment.countDocuments({ course: courseId });

    if (count >= course.maxStudents) {
      return res.status(400).json({ message: "Course is full" });
    }

    const enrollment = await Enrollment.create({
      student: studentId,
      course: courseId,
    });

    res.status(201).json({
      message: "Enrolled successfully",
      enrollment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const dropCourse = async (req, res) => {
  try {
    const studentId = req.user.id;
    const courseId = req.params.courseId;

    const deleted = await Enrollment.findOneAndDelete({
      student: studentId,
      course: courseId,
    });

    if (!deleted) {
      return res.status(404).json({
        message: "You are not enrolled in this course",
      });
    }

    res.json({
      message: "Course dropped successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET MY COURSES (student)
const myCourses = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      student: req.user.id,
    }).populate("course");

    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  enrollCourse,
  myCourses,
  dropCourse,
};