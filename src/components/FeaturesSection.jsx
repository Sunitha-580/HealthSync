import React from "react";
import FeatureCard from "./FeatureCard";
import "../styles/FeaturesSection.css";

function FeaturesSection() {
  const features = [
    {
      icon: "fa-pills",
      title: "Medication Tracker",
      description:
        "Easily track your medications and set reminders for timely doses with our intuitive system.",
    },
    {
      icon: "fa-calculator",
      title: "Health Calculators",
      description:
        "Calculate BMI, BMR, body fat percentage, and other essential health metrics accurately.",
    },
    {
      icon: "fa-bell",
      title: "Smart Reminders",
      description:
        "Never miss a dose with our intelligent reminder system that keeps you on track.",
    },
  ];

  return (
    <section className="features-section">
      <div className="features-header">
        <h2 className="features-title">Our Features</h2>
        <p className="features-subtitle">
          Comprehensive health management tools designed for your wellness
          journey
        </p>
      </div>
      <div className="features-grid">
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturesSection;
