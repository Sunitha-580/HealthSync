import "../styles/AboutUs.css";

function AboutUs() {
  return (
    <div className="aboutus-container">
      {/* Hero Section */}
      <div className="aboutus-hero">
        <h1>About HealthSync</h1>
        <p className="hero-subtitle">Your Personal Health Companion</p>
      </div>

      {/* Mission & Vision */}
      <div className="content-grid">
        <div className="content-card">
          <div className="card-icon">
            <i className="fas fa-bullseye"></i>
          </div>
          <h2>Our Mission</h2>
          <p>
            To make healthcare accessible and simple through technology that
            helps you track, manage, and understand your health better.
          </p>
        </div>

        <div className="content-card">
          <div className="card-icon">
            <i className="fas fa-eye"></i>
          </div>
          <h2>Our Vision</h2>
          <p>
            We believe everyone should have the tools to take control of their
            health journey with intuitive, accessible technology.
          </p>
        </div>
      </div>

      {/* Features */}
      <div className="features-section">
        <h2>What We Offer</h2>
        <div className="features-grid">
          <div className="feature-card">
            <i className="fas fa-pills"></i>
            <h3>Medication Tracking</h3>
            <p>Track medications and set reminders</p>
          </div>
          <div className="feature-card">
            <i className="fas fa-calculator"></i>
            <h3>Health Calculators</h3>
            <p>BMI, BMR, and body fat calculations</p>
          </div>
          <div className="feature-card">
            <i className="fas fa-bell"></i>
            <h3>Smart Reminders</h3>
            <p>Never miss important health tasks</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
