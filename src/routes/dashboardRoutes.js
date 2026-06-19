const express = require("express");
const router = express.Router();

const {
  studentDashboard,
  professorDashboard,
  adminDashboard,
} = require("../controllers/dashboardController");

const { protect } = require("../middleware/authMiddleware");
const { checkRole } = require("../middleware/roleMiddleware");

// STUDENT
router.get("/student", protect, checkRole("student"), studentDashboard);

// PROFESSOR
router.get("/professor", protect, checkRole("professor"), professorDashboard);

// ADMIN
router.get("/admin", protect, checkRole("admin"), adminDashboard);

module.exports = router;