import React, { useEffect, useState, useContext } from "react";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";
import "../styles/MedicationSection.css";

const MedicationSection = () => {
  const { user, loading: authLoading } = useContext(AuthContext);

  const [medications, setMedications] = useState([]);
  const [formData, setFormData] = useState({
    medName: "",
    dose: "",
    repeat: "daily",
    notes: "",
    localDate: new Date().toISOString().slice(0, 10),
    localTime: "08:00",
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showCustomTime, setShowCustomTime] = useState(false);

  // Frequency options
  const frequencyOptions = [
    { value: "once", label: "Once only" },
    { value: "daily", label: "Daily" },
    { value: "weekly", label: "Weekly" },
    { value: "monthly", label: "Monthly" },
  ];

  const timeOfDayOptions = [
    { value: "08:00", label: "Morning (8:00 AM)" },
    { value: "12:00", label: "Afternoon (12:00 PM)" },
    { value: "18:00", label: "Evening (6:00 PM)" },
    { value: "22:00", label: "Night (10:00 PM)" },
    { value: "custom", label: "Custom Time" },
  ];

  useEffect(() => {
    if (user && user._id) {
      loadMeds();
    }
  }, [user]);

  const loadMeds = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/medications/user/${user._id}`);
      console.log("Medications loaded:", res.data);
      setMedications(res.data || []);
    } catch (err) {
      console.error("loadMeds error:", err);
      alert(
        "Failed to load medications: " +
          (err.response?.data?.message || err.message)
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.medName || !formData.dose || !formData.localTime) {
      alert("Please provide medication name, dosage, and time.");
      return;
    }

    try {
      if (!user || !user._id) {
        throw new Error("User not available. Please login.");
      }

      const medicationData = {
        ...formData,
        userId: user._id,
      };

      console.log("Submitting medication:", medicationData);

      if (editingId) {
        // Update existing medication
        const res = await API.patch(
          `/medications/${editingId}`,
          medicationData
        );
        console.log("Update response:", res.data);
        setMedications((prev) =>
          prev.map((m) => (m._id === editingId ? res.data : m))
        );
        setEditingId(null);
        alert("Medication updated successfully!");
      } else {
        // Add new medication
        const res = await API.post("/medications", medicationData);
        console.log("Create response:", res.data);
        setMedications((prev) => [...prev, res.data]);
        alert("Medication added successfully!");
      }

      // Reset form
      resetForm();
    } catch (err) {
      console.error("handleSubmit error:", err);
      alert(
        "Save/update failed: " +
          (err.response?.data?.message || err.message || "Unknown error")
      );
    }
  };

  const handleEdit = (med) => {
    setEditingId(med._id);
    const dt = new Date(med.scheduledAt);
    const dateStr = dt.toISOString().slice(0, 10);
    const timeStr = med.localTime || dt.toTimeString().slice(0, 5);

    setFormData({
      medName: med.medName || "",
      dose: med.dose || "",
      repeat: med.repeat || "daily",
      notes: med.notes || "",
      localDate: dateStr,
      localTime: timeStr,
      timezone:
        med.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
    });

    // Check if it's a custom time
    const isCustomTime = !["08:00", "12:00", "18:00", "22:00"].includes(
      timeStr
    );
    setShowCustomTime(isCustomTime);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this medication?"))
      return;

    try {
      console.log("Deleting medication:", id);
      await API.delete(`/medications/${id}`);
      setMedications((prev) => prev.filter((m) => m._id !== id));
      alert("Medication deleted successfully!");
    } catch (err) {
      console.error("handleDelete error:", err);
      alert(
        "Delete failed: " +
          (err.response?.data?.message || err.message || "Unknown error")
      );
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    console.log("Field changed:", name, value); 

    if (name === "localTime") {
      if (value === "custom") {
        setShowCustomTime(true);
        setFormData((prev) => ({
          ...prev,
          [name]: prev.localTime, 
        }));
      } else {
        // When selecting a predefined time
        setShowCustomTime(false);
        setFormData((prev) => ({
          ...prev,
          [name]: value,
        }));
      }
    } else {
      // For all other fields
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // Separate handler for custom time input
  const handleCustomTimeChange = (e) => {
    const { value } = e.target;
    setFormData((prev) => ({
      ...prev,
      localTime: value,
    }));
  };

  const resetForm = () => {
    setEditingId(null);
    setShowCustomTime(false);
    setFormData({
      medName: "",
      dose: "",
      repeat: "daily",
      notes: "",
      localDate: new Date().toISOString().slice(0, 10),
      localTime: "08:00",
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    });
  };

  const cancelEdit = () => {
    resetForm();
  };

  const getTimeOfDay = (time) => {
    const hour = parseInt(time.split(":")[0]);
    if (hour < 12) return "Morning";
    if (hour < 17) return "Afternoon";
    if (hour < 21) return "Evening";
    return "Night";
  };

  if (authLoading) return <div className="loading">Loading user...</div>;
  if (!user)
    return <div className="error">Please login to view your medications.</div>;

  return (
    <div className="medication-section">
      <h2>{editingId ? "Edit Medication" : "Add New Medication"}</h2>

      <form className="medication-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Medication Name *</label>
          <input
            type="text"
            name="medName"
            value={formData.medName}
            onChange={handleChange}
            placeholder="e.g., Aspirin, Vitamin D"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Dosage *</label>
            <input
              type="text"
              name="dose"
              value={formData.dose}
              onChange={handleChange}
              placeholder="e.g., 500mg, 1 tablet"
              required
            />
          </div>

          <div className="form-group">
            <label>Frequency</label>
            <select
              name="repeat"
              value={formData.repeat}
              onChange={handleChange}
            >
              {frequencyOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Start Date</label>
            <input
              type="date"
              name="localDate"
              value={formData.localDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Time of Day</label>
            <select
              name="localTime"
              value={showCustomTime ? "custom" : formData.localTime}
              onChange={handleChange}
            >
              {timeOfDayOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {showCustomTime && (
          <div className="form-group">
            <label>Custom Time *</label>
            <input
              type="time"
              name="customTime"
              value={formData.localTime}
              onChange={handleCustomTimeChange}
              required
            />
          </div>
        )}

        <div className="form-group">
          <label>Notes (Optional)</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Any additional instructions..."
            rows="3"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            {editingId ? "Update Medication" : "Add Medication"}
          </button>
          {editingId && (
            <button type="button" className="cancel-btn" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="medication-list">
        <h3>Your Medications ({medications.length})</h3>

        {loading ? (
          <div className="loading">Loading medications...</div>
        ) : medications.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-pills"></i>
            <p>No medications added yet.</p>
            <p>Add your first medication above to get started!</p>
          </div>
        ) : (
          medications.map((med) => (
            <div key={med._id} className="medication-card">
              <div className="medication-info">
                <div className="med-header">
                  <h4>{med.medName}</h4>
                  <span
                    className={`status ${
                      med.notified ? "notified" : "pending"
                    }`}
                  >
                    {med.notified ? "Notified" : "Pending"}
                  </span>
                </div>
                <p>
                  <strong>Dosage:</strong> {med.dose}
                </p>
                <p>
                  <strong>Time:</strong> {getTimeOfDay(med.localTime)} (
                  {med.localTime})
                </p>
                <p>
                  <strong>Frequency:</strong> {med.repeat}
                </p>
                <p>
                  <strong>Next Dose:</strong>{" "}
                  {new Date(med.scheduledAt).toLocaleString()}
                </p>
                {med.notes && (
                  <p>
                    <strong>Notes:</strong> {med.notes}
                  </p>
                )}
              </div>
              <div className="card-actions">
                <button className="edit-btn" onClick={() => handleEdit(med)}>
                  <i className="fas fa-edit"></i> Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(med._id)}
                >
                  <i className="fas fa-trash"></i> Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MedicationSection;
