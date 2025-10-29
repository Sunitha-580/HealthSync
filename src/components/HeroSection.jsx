import { useNavigate } from "react-router-dom";
import "../styles/HeroSection.css";

function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">
          Your Health,
          <span className="highlight"> Simplified</span>
        </h1>
        <p className="hero-description">
          Track medications, calculate health metrics, and set reminders in one
          place.
        </p>

        <div className="section-buttons">
          <button
            className="get-started-btn"
            onClick={() => navigate("/healthTracker")}
          >
            Get Started
          </button>
          <button className="learn-more-btn" onClick={() => navigate("/about")}>
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
