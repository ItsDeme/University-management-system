const express = require("express");
const router = express.Router();

const {
  enrollCourse,
  myCourses,
  dropCourse,
} = require("../controllers/enrollmentController");

const { protect } = require("../middleware/authMiddleware");

// enroll course
router.post("/:courseId", protect, enrollCourse);

// view my courses
router.get("/my", protect, myCourses);

// drop course
router.delete("/:courseId", protect, dropCourse);

module.exports = router;