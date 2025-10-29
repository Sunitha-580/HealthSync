import React, { useState } from "react";
import "../styles/Calculator.css";

const BodyFatCalculator = () => {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [waist, setWaist] = useState("");
  const [neck, setNeck] = useState("");
  const [hip, setHip] = useState("");
  const [bodyFat, setBodyFat] = useState(null);
  const [bodyFatCategory, setBodyFatCategory] = useState("");
  const [error, setError] = useState("");

  const validateInputs = () => {
    if (!age || !height || !weight || !waist || !neck) {
      setError("Please fill in all required fields");
      return false;
    }
    if (gender === "female" && !hip) {
      setError("Hip measurement is required for females");
      return false;
    }
    if (age < 1 || age > 120) {
      setError("Please enter a valid age (1-120)");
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
    if (waist < 40 || waist > 200) {
      setError("Please enter a valid waist measurement (40-200 cm)");
      return false;
    }
    if (neck < 20 || neck > 60) {
      setError("Please enter a valid neck measurement (20-60 cm)");
      return false;
    }
    if (gender === "female" && (hip < 60 || hip > 200)) {
      setError("Please enter a valid hip measurement (60-200 cm)");
      return false;
    }
    if (waist <= neck) {
      setError("Waist measurement must be larger than neck measurement");
      return false;
    }
    setError("");
    return true;
  };

  const calculateBodyFat = () => {
    if (!validateInputs()) return;

    let bodyFatPercentage;

    if (gender === "male") {
      bodyFatPercentage =
        495 /
          (1.0324 -
            0.19077 * Math.log10(waist - neck) +
            0.15456 * Math.log10(height)) -
        450;
    } else {
      bodyFatPercentage =
        495 /
          (1.29579 -
            0.35004 * Math.log10(waist + hip - neck) +
            0.221 * Math.log10(height)) -
        450;
    }

    const roundedBodyFat = Math.max(0, bodyFatPercentage).toFixed(1);
    setBodyFat(roundedBodyFat);
    determineCategory(parseFloat(roundedBodyFat));
  };

  const determineCategory = (fatPercentage) => {
    const categories =
      gender === "male"
        ? {
            essential: { max: 5, name: "Essential Fat" },
            athletic: { min: 6, max: 13, name: "Athletic" },
            fit: { min: 14, max: 17, name: "Fit" },
            average: { min: 18, max: 24, name: "Average" },
            obese: { min: 25, name: "Obese" },
          }
        : {
            essential: { max: 13, name: "Essential Fat" },
            athletic: { min: 14, max: 20, name: "Athletic" },
            fit: { min: 21, max: 24, name: "Fit" },
            average: { min: 25, max: 31, name: "Average" },
            obese: { min: 32, name: "Obese" },
          };

    if (fatPercentage <= categories.essential.max)
      setBodyFatCategory("Essential Fat");
    else if (fatPercentage <= categories.athletic.max)
      setBodyFatCategory("Athletic");
    else if (fatPercentage <= categories.fit.max) setBodyFatCategory("Fit");
    else if (fatPercentage <= categories.average.max)
      setBodyFatCategory("Average");
    else setBodyFatCategory("Obese");
  };

  const getBodyFatColor = () => {
    if (!bodyFatCategory) return "#666";
    switch (bodyFatCategory) {
      case "Essential Fat":
        return "#ff6b6b";
      case "Athletic":
        return "#51cf66";
      case "Fit":
        return "#69db7c";
      case "Average":
        return "#ffd43b";
      case "Obese":
        return "#ff6b6b";
      default:
        return "#666";
    }
  };

  const getSuggestion = () => {
    switch (bodyFatCategory) {
      case "Essential Fat":
        return "Your body fat is very low. Consider consulting a healthcare professional.";
      case "Athletic":
        return "Excellent! Maintain your current fitness routine and balanced nutrition.";
      case "Fit":
        return "Great condition! Continue with regular exercise and healthy eating.";
      case "Average":
        return "Good baseline. Consider incorporating more cardio and strength training.";
      case "Obese":
        return "Focus on gradual weight loss through diet and exercise. Consult a professional.";
      default:
        return "";
    }
  };

  return (
    <div className="calculator">
      <h2>Body Fat Percentage Calculator</h2>
      <p className="calculator-description">
        Calculate your body fat percentage using the US Navy method.
      </p>

      {error && (
        <div className="error-message">
          <i className="fas fa-exclamation-triangle"></i> {error}
        </div>
      )}

      <div className="input-row">
        <div className="input-group">
          <label>Age (years) *</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Enter age"
            min="1"
            max="120"
          />
        </div>

        <div className="input-group">
          <label>Gender *</label>
          <select value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>

      <div className="input-row">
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
      </div>

      <div className="input-row">
        <div className="input-group">
          <label>Waist Circumference (cm) *</label>
          <input
            type="number"
            value={waist}
            onChange={(e) => setWaist(e.target.value)}
            placeholder="Waist measurement"
            min="40"
            max="200"
          />
        </div>

        <div className="input-group">
          <label>Neck Circumference (cm) *</label>
          <input
            type="number"
            value={neck}
            onChange={(e) => setNeck(e.target.value)}
            placeholder="Neck measurement"
            min="20"
            max="60"
          />
        </div>
      </div>

      {gender === "female" && (
        <div className="input-group">
          <label>Hip Circumference (cm) *</label>
          <input
            type="number"
            value={hip}
            onChange={(e) => setHip(e.target.value)}
            placeholder="Hip measurement"
            min="60"
            max="200"
          />
        </div>
      )}

      <button onClick={calculateBodyFat} className="calculate-btn">
        Calculate Body Fat %
      </button>

      {bodyFat && (
        <div className="result-container">
          <div
            className="bodyfat-result"
            style={{ borderColor: getBodyFatColor() }}
          >
            <h3>Your Body Fat Percentage</h3>
            <div className="result-value" style={{ color: getBodyFatColor() }}>
              {bodyFat}%
            </div>
            <div
              className="result-category"
              style={{ color: getBodyFatColor() }}
            >
              {bodyFatCategory}
            </div>
          </div>

          <div className="bodyfat-chart">
            <h4>Body Fat Categories</h4>
            <div className="gender-categories">
              <div className="category-section">
                <h5>Men</h5>
                <div className="category-list">
                  <div className="category-item">
                    <span className="category-name">Essential Fat:</span>
                    <span className="category-range">2-5%</span>
                  </div>
                  <div className="category-item">
                    <span className="category-name">Athletic:</span>
                    <span className="category-range">6-13%</span>
                  </div>
                  <div className="category-item">
                    <span className="category-name">Fit:</span>
                    <span className="category-range">14-17%</span>
                  </div>
                  <div className="category-item">
                    <span className="category-name">Average:</span>
                    <span className="category-range">18-24%</span>
                  </div>
                  <div className="category-item">
                    <span className="category-name">Obese:</span>
                    <span className="category-range">25%+</span>
                  </div>
                </div>
              </div>

              <div className="category-section">
                <h5>Women</h5>
                <div className="category-list">
                  <div className="category-item">
                    <span className="category-name">Essential Fat:</span>
                    <span className="category-range">10-13%</span>
                  </div>
                  <div className="category-item">
                    <span className="category-name">Athletic:</span>
                    <span className="category-range">14-20%</span>
                  </div>
                  <div className="category-item">
                    <span className="category-name">Fit:</span>
                    <span className="category-range">21-24%</span>
                  </div>
                  <div className="category-item">
                    <span className="category-name">Average:</span>
                    <span className="category-range">25-31%</span>
                  </div>
                  <div className="category-item">
                    <span className="category-name">Obese:</span>
                    <span className="category-range">32%+</span>
                  </div>
                </div>
              </div>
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

export default BodyFatCalculator;
