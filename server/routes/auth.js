// Defines URL endpoints for login, signup, profile

const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  signup,
  login,
  getProfile,
  updateProfile,
  deleteProfile,
} = require("../controllers/authController");

// Public routes
router.post("/signup", signup);
router.post("/login", login);

// Protected routes
router.get("/profile", authMiddleware, getProfile);
router.put("/profile", authMiddleware, updateProfile);
router.delete("/profile", authMiddleware, deleteProfile); // Add this line

module.exports = router;
