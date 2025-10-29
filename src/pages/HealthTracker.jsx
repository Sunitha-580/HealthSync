// pages/HealthTracker.jsx
import React, { useState } from "react";
import MedicationSection from "../components/MedicationSection.jsx";
import CalculatorSection from "../components/CalculatorSection.jsx";
import "../styles/HealthTracker.css";
import Header from "../components/Header.jsx"

function HealthTracker() {
  const [activeSection, setActiveSection] = useState("menu");

  const renderContent = () => {
    switch (activeSection) {
      case "medication":
        return <MedicationSection />;
      case "calculator":
        return <CalculatorSection />;
      case "menu":
      default:
        return (
          <div className="health-tracker-menu">
            <h2>Health Tracker</h2>
            <p>Track your medications and calculate health metrics</p>

            <div className="feature-cards">
              <div
                className="feature-card"
                onClick={() => setActiveSection("medication")}
              >
                <div className="feature-icon">
                  <i className="fas fa-pills"></i>
                </div>
                <h3>Medication Tracker</h3>
                <p>Track your medications and set reminders</p>
              </div>

              <div
                className="feature-card"
                onClick={() => setActiveSection("calculator")}
              >
                <div className="feature-icon">
                  <i className="fas fa-calculator"></i>
                </div>
                <h3>Health Calculator</h3>
                <p>Calculate BMI, BMR, Body Fat, and more</p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div>
      <Header/>
      <div className="health-tracker">
        {activeSection !== "menu" && (
          <button
            className="back-button"
            onClick={() => setActiveSection("menu")}
          >
            <i className="fas fa-arrow-left"></i> Back to Menu
          </button>
        )}
        {renderContent()}
      </div>
    </div>
  );
}

export default HealthTracker;
