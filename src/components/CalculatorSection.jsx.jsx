import BMICalculator from "./BMICalculator";
import BMRCalculator from "./BMRCalculator";
import BodyFatCalculator from "./BodyFatCalculator";
import WaistToHeightCalculator from "./WaistToHeightCalculator";
import React, { useState } from 'react';
import '../styles/CalculatorSection.css';

const CalculatorSection = () => {
  const [activeCalculator, setActiveCalculator] = useState(null);

  const calculators = [
    {
      id: 'bmi',
      name: 'BMI Calculator',
      icon: 'fas fa-weight-scale',
      description: 'Body Mass Index'
    },
    {
      id: 'bmr',
      name: 'BMR Calculator',
      icon: 'fas fa-fire',
      description: 'Basal Metabolic Rate'
    },
    {
      id: 'bodyfat',
      name: 'Body Fat %',
      icon: 'fas fa-percentage',
      description: 'Body Fat Percentage'
    },
    {
      id: 'wth',
      name: 'Waist to Height',
      icon: 'fas fa-ruler-combined',
      description: 'Waist to Height Ratio'
    }
  ];

  if (activeCalculator) {
    return (
      <div className="calculator-detail">
        <button 
          className="back-button"
          onClick={() => setActiveCalculator(null)}
        >
          <i className="fas fa-arrow-left"></i> Back to Calculators
        </button>
        {activeCalculator === 'bmi' && <BMICalculator />}
        {activeCalculator === 'bmr' && <BMRCalculator />}
        {activeCalculator === 'bodyfat' && <BodyFatCalculator />}
        {activeCalculator === 'wth' && <WaistToHeightCalculator />}
      </div>
    );
  }

  return (
    <div className="calculator-section">
      <h2>Health Calculators</h2>
      <p>Choose a calculator to assess your health metrics</p>
      
      <div className="calculator-grid">
        {calculators.map(calc => (
          <div 
            key={calc.id}
            className="calculator-card"
            onClick={() => setActiveCalculator(calc.id)}
          >
            <div className="calculator-icon">
              <i className={calc.icon}></i>
            </div>
            <h3>{calc.name}</h3>
            <p>{calc.description}</p>
            <div className="calculator-arrow">
              <i className="fas fa-chevron-right"></i>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalculatorSection;