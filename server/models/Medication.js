// Defines each medicine reminder information

const mongoose = require("mongoose");

const medicationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  userPhone: { type: String, required: false },
  medName: { type: String, required: true },
  dose: { type: String, required: true },
  repeat: { type: String, required: false },
  notes: { type: String, required: false },
  localDate: { type: String, required: true },
  localTime: { type: String, required: true },
  timezone: { type: String, required: true },
  scheduledAt: { type: Date },
  notified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

// Automatically set scheduledAt before saving
medicationSchema.pre("save", function (next) {
  if (this.localDate && this.localTime) {
    this.scheduledAt = new Date(`${this.localDate}T${this.localTime}:00`);
  }
  next();
});

module.exports = mongoose.model("Medication", medicationSchema);
