import React, { useState } from "react";
import "../styles/Calculator.css";

const BMICalculator = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  const validateInputs = () => {
    if (!height || !weight) {
      setError("Please fill in all required fields");
      return false;
    }
    if (height < 50 || height > 250) {
      setError("Please enter a valid height (50-250 cm)");
      return false;
    }
    if (weight < 20 || weight > 300) {
      setError("Please enter a valid weight (20-300 kg)");
      return false;
    }
    setError("");
    return true;
  };

  const calculateBMI = () => {
    if (!validateInputs()) return;

    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
    setBmi(bmiValue);

    // Determine category
    if (bmiValue < 18.5) setCategory("Underweight");
    else if (bmiValue < 25) setCategory("Normal weight");
    else if (bmiValue < 30) setCategory("Overweight");
    else setCategory("Obese");
  };

  const getBMIColor = () => {
    if (!bmi) return "#666";
    if (bmi < 18.5) return "#ff6b6b";
    if (bmi < 25) return "#51cf66";
    if (bmi < 30) return "#ffd43b";
    return "#ff6b6b";
  };

  const getSuggestion = () => {
    switch (category) {
      case "Underweight":
        return "Consider increasing calorie intake with nutrient-dense foods and strength training.";
      case "Normal weight":
        return "Great! Maintain your current lifestyle with balanced diet and regular exercise.";
      case "Overweight":
        return "Focus on balanced diet and regular physical activity. Consider consulting a nutritionist.";
      case "Obese":
        return "Recommended to consult healthcare provider for personalized weight management plan.";
      default:
        return "";
    }
  };

  return (
    <div className="calculator">
      <h2>BMI Calculator</h2>
      <p className="calculator-description">
        Body Mass Index (BMI) is a measure of body fat based on height and
        weight.
      </p>

      {error && (
        <div className="error-message">
          <i className="fas fa-exclamation-triangle"></i> {error}
        </div>
      )}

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

      <div className="input-group">
        <label>Weight (kg) *</label>
        <input
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="Enter weight"
          min="20"
          max="300"
        />
      </div>

      <button onClick={calculateBMI} className="calculate-btn">
        Calculate BMI
      </button>

      {bmi && (
        <div className="result-container">
          <div className="bmi-result" style={{ borderColor: getBMIColor() }}>
            <h3>Your BMI</h3>
            <div className="bmi-value" style={{ color: getBMIColor() }}>
              {bmi}
            </div>
            <div className="bmi-category" style={{ color: getBMIColor() }}>
              {category}
            </div>
          </div>

          <div className="bmi-chart">
            <h4>BMI Categories:</h4>
            <div className="chart-bar">
              <span className="underweight">Underweight (&lt;18.5)</span>
              <span className="normal">Normal (18.5-24.9)</span>
              <span className="overweight">Overweight (25-29.9)</span>
              <span className="obese">Obese (≥30)</span>
            </div>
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

export default BMICalculator;
