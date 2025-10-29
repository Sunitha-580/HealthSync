import React, { useState } from "react";
import "../styles/Calculator.css";

const BMRCalculator = () => {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmr, setBmr] = useState(null);
  const [activityLevel, setActivityLevel] = useState(1.2);
  const [error, setError] = useState("");

  const validateInputs = () => {
    if (!age || !height || !weight) {
      setError("Please fill in all required fields");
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
    setError("");
    return true;
  };

  const calculateBMR = () => {
    if (!validateInputs()) return;

    let bmrValue;
    if (gender === "male") {
      bmrValue = 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age;
    } else {
      bmrValue = 447.593 + 9.247 * weight + 3.098 * height - 4.33 * age;
    }
    setBmr(bmrValue.toFixed(0));
  };

  const getDailyCalories = () => {
    if (!bmr) return null;

    const activityMultipliers = {
      1.2: "Sedentary (little or no exercise)",
      1.375: "Lightly active (light exercise 1-3 days/week)",
      1.55: "Moderately active (moderate exercise 3-5 days/week)",
      1.725: "Very active (hard exercise 6-7 days/week)",
      1.9: "Extra active (very hard exercise & physical job)",
    };

    const maintenanceCalories = (bmr * activityLevel).toFixed(0);
    const weightLossCalories = Math.max(0, maintenanceCalories - 500).toFixed(
      0
    );
    const weightGainCalories = (parseFloat(maintenanceCalories) + 500).toFixed(
      0
    );

    return {
      maintenance: maintenanceCalories,
      weightLoss: weightLossCalories,
      weightGain: weightGainCalories,
      activityDescription: activityMultipliers[activityLevel],
    };
  };

  const dailyCalories = getDailyCalories();

  return (
    <div className="calculator">
      <h2>BMR Calculator</h2>
      <p className="calculator-description">
        Basal Metabolic Rate (BMR) is the number of calories your body needs at
        rest.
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

      <div className="input-group">
        <label>Activity Level *</label>
        <select
          value={activityLevel}
          onChange={(e) => setActivityLevel(parseFloat(e.target.value))}
        >
          <option value={1.2}>Sedentary (little or no exercise)</option>
          <option value={1.375}>
            Lightly active (light exercise 1-3 days/week)
          </option>
          <option value={1.55}>
            Moderately active (moderate exercise 3-5 days/week)
          </option>
          <option value={1.725}>
            Very active (hard exercise 6-7 days/week)
          </option>
          <option value={1.9}>
            Extra active (very hard exercise & physical job)
          </option>
        </select>
      </div>

      <button onClick={calculateBMR} className="calculate-btn">
        Calculate BMR
      </button>

      {bmr && (
        <div className="result-container">
          <div className="bmr-result">
            <h3>Your BMR Results</h3>
            <div className="main-result">
              <div className="result-value">{bmr}</div>
              <div className="result-label">calories/day</div>
            </div>
            <p>This is how many calories your body needs at complete rest.</p>
          </div>

          <div className="calorie-breakdown">
            <h4>Daily Calorie Needs</h4>
            <div className="calorie-cards">
              <div className="calorie-card weight-loss">
                <h5>Weight Loss</h5>
                <div className="calorie-value">{dailyCalories.weightLoss}</div>
                <div className="calorie-label">calories/day</div>
                <small>500 cal deficit</small>
              </div>

              <div className="calorie-card maintenance">
                <h5>Maintenance</h5>
                <div className="calorie-value">{dailyCalories.maintenance}</div>
                <div className="calorie-label">calories/day</div>
                <small>{dailyCalories.activityDescription}</small>
              </div>

              <div className="calorie-card weight-gain">
                <h5>Weight Gain</h5>
                <div className="calorie-value">{dailyCalories.weightGain}</div>
                <div className="calorie-label">calories/day</div>
                <small>500 cal surplus</small>
              </div>
            </div>
          </div>

          <div className="suggestion">
            <h4>Recommendation:</h4>
            <p>
              For weight loss, aim for {dailyCalories.weightLoss} calories per
              day. For maintenance, consume {dailyCalories.maintenance}{" "}
              calories. Combine proper nutrition with regular exercise for best
              results.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default BMRCalculator;
