// Handles CRUD operations for reminders

const Medication = require("../models/Medication");
const User = require("../models/User");

const createMedication = async (req, res) => {
  try {
    const { medName, dose, repeat, notes, localDate, localTime, timezone } =
      req.body;

    // Get user from database
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Create medication
    const medication = new Medication({
      userId: req.user.id,
      userPhone: user.phone,
      medName,
      dose,
      repeat: repeat || "daily",
      notes,
      localDate: localDate || new Date().toISOString().split("T")[0],
      localTime,
      timezone: timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
    });

    await medication.save();

    // Populate user data for response
    const populatedMed = await Medication.findById(medication._id).populate(
      "userId",
      "name email phone"
    );

    res.status(201).json(populatedMed);
  } catch (err) {
    console.error("Error creating medication:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getMedicationsByUser = async (req, res) => {
  try {
    const medications = await Medication.find({ userId: req.params.userId })
      .populate("userId", "name email phone")
      .sort({ scheduledAt: 1 });

    res.json(medications);
  } catch (err) {
    console.error("Error fetching medications:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

const updateMedication = async (req, res) => {
  try {
    const { id } = req.params;
    const { medName, dose, repeat, notes, localDate, localTime, timezone } =
      req.body;

    // Find and update medication
    const medication = await Medication.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      {
        medName,
        dose,
        repeat,
        notes,
        localDate,
        localTime,
        timezone,
        scheduledAt: new Date(`${localDate}T${localTime}:00`),
      },
      { new: true }
    ).populate("userId", "name email phone");

    if (!medication) {
      return res.status(404).json({ message: "Medication not found" });
    }

    res.json(medication);
  } catch (err) {
    console.error("Error updating medication:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

const deleteMedication = async (req, res) => {
  try {
    const { id } = req.params;

    const medication = await Medication.findOneAndDelete({
      _id: id,
      userId: req.user.id,
    });

    if (!medication) {
      return res.status(404).json({ message: "Medication not found" });
    }

    res.json({ message: "Medication deleted successfully" });
  } catch (err) {
    console.error("Error deleting medication:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  createMedication,
  getMedicationsByUser,
  updateMedication,
  deleteMedication,
};
