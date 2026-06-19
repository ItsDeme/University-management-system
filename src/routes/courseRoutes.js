const express = require("express");
const router = express.Router();

const {
  createCourse,
  deleteCourse,
  getCourses,
  getCourseStudents,
} = require("../controllers/courseController");

const { protect, checkRole } = require("../middleware/authMiddleware");

router.get("/", protect, getCourses);

router.post(
  "/",
  protect,
  checkRole("professor", "admin"),
  createCourse
);

router.delete(
  "/:id",
  protect,
  checkRole("professor", "admin"),
  deleteCourse
);

router.get(
  "/:id/students",
  protect,
  checkRole("professor", "admin"),
  getCourseStudents
);

module.exports = router;