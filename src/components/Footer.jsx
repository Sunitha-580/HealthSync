import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      {/* HealthSync Info Section */}
      <div className="footer-section">
        <h4 className="footer-title">HealthSync</h4>
        <p>Your Personal Health Companion</p>
        <p>Track, Monitor, and Improve Your Health</p>
        <p>info@healthsync.com</p>
      </div>

      {/* Quick Links Section */}
      <div className="footer-section">
        <h4 className="footer-title">Quick Links</h4>
        <ul className="footer-list">
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/about">About Us</a>
          </li>
          <li>
            <a href="/profile">Profile</a>
          </li>
        </ul>
      </div>

      {/* Health Services Section */}
      <div className="footer-section">
        <h4 className="footer-title">Health Tools</h4>
        <ul className="footer-list">
          <li>
            <a href="/healthTracker">Health Tracker</a>
          </li>
          <li>
            <a href="/healthTracker">Medication</a>
          </li>
          <li>
            <a href="/healthTracker">Calculators</a>
          </li>
          <li>
            <a href="/reminder">Reminders</a>
          </li>
        </ul>
      </div>

      {/* Social Media Section */}
      <div className="footer-section">
        <h4 className="footer-title">Connect With Us</h4>
        <div className="social-links">
          <a href="#" className="social-icon facebook" aria-label="Facebook">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="#" className="social-icon twitter" aria-label="Twitter">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="#" className="social-icon instagram" aria-label="Instagram">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="#" className="social-icon linkedin" aria-label="LinkedIn">
            <i className="fab fa-linkedin-in"></i>
          </a>
        </div>
        <p className="footer-tagline">Your Health, Our Priority</p>
      </div>

      {/* Copyright Section */}
      <div className="footer-bottom">
        <p>&copy; 2025 HealthSync. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
