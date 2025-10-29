import React, { useState } from "react";
import "../styles/Calculator.css";

const WaistToHeightCalculator = () => {
  const [waist, setWaist] = useState("");
  const [height, setHeight] = useState("");
  const [ratio, setRatio] = useState(null);
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  const validateInputs = () => {
    if (!waist || !height) {
      setError("Please fill in all required fields");
      return false;
    }
    if (waist < 40 || waist > 200) {
      setError("Please enter a valid waist measurement (40-200 cm)");
      return false;
    }
    if (height < 50 || height > 250) {
      setError("Please enter a valid height (50-250 cm)");
      return false;
    }
    setError("");
    return true;
  };

  const calculateRatio = () => {
    if (!validateInputs()) return;

    const ratioValue = (waist / height).toFixed(2);
    setRatio(ratioValue);
    determineCategory(parseFloat(ratioValue));
  };

  const determineCategory = (ratioValue) => {
    if (ratioValue < 0.35) setCategory("Extremely Slim");
    else if (ratioValue < 0.43) setCategory("Slim");
    else if (ratioValue < 0.52) setCategory("Healthy");
    else if (ratioValue < 0.58) setCategory("Overweight");
    else if (ratioValue < 0.63) setCategory("Very Overweight");
    else setCategory("Obese");
  };

  const getRatioColor = () => {
    if (!category) return "#666";
    switch (category) {
      case "Extremely Slim":
      case "Slim":
        return "#ff6b6b";
      case "Healthy":
        return "#51cf66";
      case "Overweight":
        return "#ffd43b";
      case "Very Overweight":
        return "#ff922b";
      case "Obese":
        return "#ff6b6b";
      default:
        return "#666";
    }
  };

  const getSuggestion = () => {
    switch (category) {
      case "Extremely Slim":
      case "Slim":
        return "Consider consulting a healthcare provider to ensure healthy weight management.";
      case "Healthy":
        return "Excellent! Maintain your current waist circumference through balanced diet and exercise.";
      case "Overweight":
        return "Focus on reducing waist circumference through cardio exercise and healthy eating.";
      case "Very Overweight":
        return "Prioritize weight loss through consistent exercise and calorie control.";
      case "Obese":
        return "Recommended to consult healthcare provider for personalized weight management plan.";
      default:
        return "";
    }
  };

  const getRiskLevel = () => {
    switch (category) {
      case "Extremely Slim":
      case "Slim":
        return "Low Risk";
      case "Healthy":
        return "Very Low Risk";
      case "Overweight":
        return "Moderate Risk";
      case "Very Overweight":
        return "High Risk";
      case "Obese":
        return "Very High Risk";
      default:
        return "";
    }
  };

  return (
    <div className="calculator">
      <h2>Waist to Height Ratio Calculator</h2>
      <p className="calculator-description">
        A simple measure of health risk based on your waist circumference
        relative to your height.
      </p>

      {error && (
        <div className="error-message">
          <i className="fas fa-exclamation-triangle"></i> {error}
        </div>
      )}

      <div className="input-row">
        <div className="input-group">
          <label>Waist Circumference (cm) *</label>
          <input
            type="number"
            value={waist}
            onChange={(e) => setWaist(e.target.value)}
            placeholder="Enter waist measurement"
            min="40"
            max="200"
          />
        </div>

        <div className="input-group">
          <label>Height (cm) *</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="Enter height"
            min="50"
            max="250"
          />
        </div>
      </div>

      <button onClick={calculateRatio} className="calculate-btn">
        Calculate Ratio
      </button>

      {ratio && (
        <div className="result-container">
          <div
            className="ratio-result"
            style={{ borderColor: getRatioColor() }}
          >
            <h3>Your Waist-to-Height Ratio</h3>
            <div className="result-value" style={{ color: getRatioColor() }}>
              {ratio}
            </div>
            <div className="result-category" style={{ color: getRatioColor() }}>
              {category}
            </div>
            <div className="risk-level" style={{ color: getRatioColor() }}>
              {getRiskLevel()}
            </div>
          </div>

          <div className="ratio-chart">
            <h4>Waist-to-Height Ratio Chart</h4>
            <div className="ratio-scale">
              <div className="scale-item extremely-slim">
                <span className="scale-label">Extremely Slim</span>
                <span className="scale-range">&lt; 0.35</span>
              </div>
              <div className="scale-item slim">
                <span className="scale-label">Slim</span>
                <span className="scale-range">0.35 - 0.42</span>
              </div>
              <div className="scale-item healthy">
                <span className="scale-label">Healthy</span>
                <span className="scale-range">0.43 - 0.52</span>
              </div>
              <div className="scale-item overweight">
                <span className="scale-label">Overweight</span>
                <span className="scale-range">0.53 - 0.57</span>
              </div>
              <div className="scale-item very-overweight">
                <span className="scale-label">Very Overweight</span>
                <span className="scale-range">0.58 - 0.62</span>
              </div>
              <div className="scale-item obese">
                <span className="scale-label">Obese</span>
                <span className="scale-range">≥ 0.63</span>
              </div>
            </div>
          </div>

          <div className="health-info">
            <h4>Why Waist-to-Height Ratio Matters</h4>
            <p>
              This ratio is a better indicator of health risk than BMI alone. It
              helps identify abdominal obesity, which is linked to increased
              risk of:
            </p>
            <ul>
              <li>Heart disease</li>
              <li>Type 2 diabetes</li>
              <li>High blood pressure</li>
              <li>Certain cancers</li>
            </ul>
          </div>

          <div className="suggestion">
            <h4>Recommendation:</h4>
            <p>{getSuggestion()}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WaistToHeightCalculator;
