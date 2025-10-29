// Defines URL endpoints for adding/getting reminders

const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  createMedication,
  getMedicationsByUser,
  updateMedication,
  deleteMedication,
} = require("../controllers/medicationsController");

// All medication routes are protected
router.post("/", authMiddleware, createMedication);
router.get("/user/:userId", authMiddleware, getMedicationsByUser);
router.patch("/:id", authMiddleware, updateMedication);
router.delete("/:id", authMiddleware, deleteMedication);

module.exports = router;
