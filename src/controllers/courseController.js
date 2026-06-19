const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");

// CREATE COURSE
const createCourse = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const {
      courseName,
      courseCode,
      description,
      semester,
      maxStudents,
    } = req.body;

    // 🔥 DEBUG (KEEP THIS TEMPORARILY)
    console.log("CREATE COURSE BODY:", req.body);

    // validation guard (prevents Mongoose crash)
    if (
      !courseName ||
      !courseCode ||
      !description ||
      !semester ||
      !maxStudents
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const course = await Course.create({
      courseName,
      courseCode,
      description,
      semester,
      maxStudents,
      professor: req.user.id,
    });

    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE COURSE
const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    if (
      req.user.role !== "admin" &&
      course.professor.toString() !== req.user.id
    ) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await course.deleteOne();

    res.json({ message: "Course deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ALL COURSES
const getCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate(
      "professor",
      "name email role"
    );

    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET STUDENTS IN COURSE
const getCourseStudents = async (req, res) => {
  try {
    const data = await Enrollment.find({
      course: req.params.id,
    }).populate("student", "name email role");

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createCourse,
  deleteCourse,
  getCourses,
  getCourseStudents,
};