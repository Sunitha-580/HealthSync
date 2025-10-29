import React, { useEffect, useState, useContext } from "react";
import Header from "../components/Header";
import "../styles/Reminder.css";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";

function Reminder() {
  const { user } = useContext(AuthContext);
  const [meds, setMeds] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && user._id) fetchMeds();
  }, [user]);

  const fetchMeds = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/medications/user/${user._id}`);
      setMeds(res.data || []);
    } catch (err) {
      console.error("fetchMeds error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Header />
      <div className="reminder-container">
        <div className="reminder-header">
          <h1 className="reminder-title">Reminders</h1>
          <p className="reminder-subtitle">Set a time and we'll notify you</p>
        </div>
        <div className="reminder-content">
          <div className="reminder-main-content">
            <div className="placeholder-content">
              <h3>Reminder Management</h3>
              <p>Set and manage your medication reminders here.</p>

              <div className="reminder-list">
                <h4>Upcoming Medications</h4>
                {loading ? (
                  <p>Loading...</p>
                ) : meds.length === 0 ? (
                  <p>No meds scheduled</p>
                ) : (
                  meds.map((m) => (
                    <div key={m._id} className="med-item">
                      <h4>
                        {m.medName} {m.dose}
                      </h4>
                      <p>
                        Scheduled at: {new Date(m.scheduledAt).toLocaleString()}
                      </p>
                      <p>Repeat: {m.repeat}</p>
                      <p>Notified: {m.notified ? "Yes" : "No"}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
          <div className="clock-section-wrapper">
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reminder;
