const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  deleteUser,
  getStats,
} = require("../controllers/adminController");

const { protect } = require("../middleware/authMiddleware");
const { checkRole } = require("../middleware/roleMiddleware");

// ONLY ADMIN ACCESS
router.get("/users", protect, checkRole("admin"), getAllUsers);

router.delete("/user/:id", protect, checkRole("admin"), deleteUser);

router.get("/stats", protect, checkRole("admin"), getStats);

module.exports = router;