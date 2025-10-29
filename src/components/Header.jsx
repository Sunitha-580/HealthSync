// components/Header.jsx
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";
import "../styles/Header.css";

function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logoutUser, isAuthenticated } = useContext(AuthContext);

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  // Don't show header on auth pages
  if (location.pathname === "/login" || location.pathname === "/signup") {
    return null;
  }

  return (
    <header className="header">
      {/* Logo that links to home */}
      <Link to="/" className="logo">
        <div className="logo-container">
          <i className="fas fa-heartbeat logo-icon"></i>
          <div className="logo-text">
            <h1 className="logoHead">HealthSync</h1>
            <p className="logo-subtitle">Wellness Tracker</p>
          </div>
        </div>
      </Link>

      {/* Navigation Buttons */}
      <div className="buttons">
        <Link to="/about" className="nav-link">
          <button className={isActive("/about")} data-tooltip="About">
            <i className="fas fa-info-circle"></i>
          </button>
        </Link>

        {isAuthenticated ? (
          <>
            {/* Hide profile button if we're on profile page */}
            {location.pathname !== "/profile" && (
              <Link to="/profile" className="nav-link">
                <button className={isActive("/profile")} data-tooltip="Profile">
                  <i className="fas fa-user"></i>
                </button>
              </Link>
            )}

            {/* Hide health tracker button if we're on health tracker page */}
            {location.pathname !== "/healthTracker" && (
              <Link to="/healthTracker" className="nav-link">
                <button
                  className={isActive("/healthTracker")}
                  data-tooltip="Health Tracker"
                >
                  <i className="fas fa-heart"></i>
                </button>
              </Link>
            )}

            {/* Hide reminder button if we're on reminder page */}
            {location.pathname !== "/reminder" && (
              <Link to="/reminder" className="nav-link">
                <button
                  className={isActive("/reminder")}
                  data-tooltip="Reminders"
                >
                  <i className="fas fa-bell"></i>
                </button>
              </Link>
            )}

            <button
              onClick={handleLogout}
              className="logout-btn"
              data-tooltip="Logout"
            >
              <i className="fas fa-sign-out-alt"></i>
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">
              <button className={isActive("/login")} data-tooltip="Login">
                <i className="fas fa-sign-in-alt"></i>
              </button>
            </Link>
            <Link to="/signup" className="nav-link">
              <button className={isActive("/signup")} data-tooltip="Sign Up">
                <i className="fas fa-user-plus"></i>
              </button>
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;
