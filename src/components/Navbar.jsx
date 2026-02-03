/*import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  // This function acts as the "EXIT" trigger
  const handleLogout = () => {
    // 1. You can clear localStorage/session here if you use it
    // localStorage.removeItem("userToken");

    // 2. Navigates out of the dashboard layout back to the start
    navigate("/login"); 
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-3">
      <div className="container">
        {}
        <Link className="navbar-brand fw-bold d-flex align-items-center fs-4" to="/">
          <i className="bi bi-cloud-arrow-up-fill me-2 text-primary"></i>
          LiveGallery
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          {}
          <ul className="navbar-nav ms-lg-5 me-auto mb-2 mb-lg-0">
            
            <li className="nav-item mx-lg-3">
              <Link className="nav-link d-flex align-items-center fw-semibold text-light" to="/">
                <i className="bi bi-house-door me-2"></i> Home
              </Link>
            </li>
            
            <li className="nav-item mx-lg-3">
              <Link className="nav-link d-flex align-items-center fw-semibold text-light" to="/camera">
                <i className="bi bi-camera-video me-2"></i> Live Camera
              </Link>
            </li>
            
            <li className="nav-item mx-lg-3">
              <Link className="nav-link d-flex align-items-center fw-semibold text-light" to="/gallery">
                <i className="bi bi-images me-2"></i> Gallery
              </Link>
            </li>
            
            <li className="nav-item mx-lg-3">
              <Link className="nav-link d-flex align-items-center fw-semibold text-light" to="/admin">
                <i className="bi bi-shield-lock me-2"></i> Admin
              </Link>
            </li>
          </ul>

          {}
          <div className="d-flex align-items-center border-start ps-lg-4 ms-lg-2 border-secondary">
            <button 
              className="btn btn-outline-danger btn-sm fw-bold px-3 d-flex align-items-center shadow-sm transition-all" 
              onClick={handleLogout}
              title="Exit to Login"
            >
              <i className="bi bi-box-arrow-right me-2"></i> Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );*/


  import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  /**
   * THE TRUE INDUSTRY EXIT:
   * 1. Clears all session and local storage to protect corporate data.
   * 2. Uses window.location.replace to prevent the "Back" button from working.
   * 3. Sends the user to a blank page to completely exit the app environment.
   */
  const handleHardExit = () => {
    localStorage.clear();
    sessionStorage.clear();
    
    // This removes the application from the browser history and closes the session view
    window.location.replace("about:blank"); 
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top py-3">
      <div className="container">
        {/* Brand with Primary Blue Icon */}
        <Link className="navbar-brand fw-bold d-flex align-items-center text-white fs-4" to="/">
          <i className="bi bi-camera-reels-fill me-2 text-primary"></i>
          LiveGallery
        </Link>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto me-auto mb-2 mb-lg-0">
            {/* Navigation Items with Industry Blue Icons */}
            <li className="nav-item mx-lg-3">
              <Link className="nav-link d-flex align-items-center fw-semibold text-light" to="/">
                <i className="bi bi-house-door-fill me-2 text-primary"></i> Home
              </Link>
            </li>
            
            <li className="nav-item mx-lg-3">
              <Link className="nav-link d-flex align-items-center fw-semibold text-light" to="/camera">
                <i className="bi bi-broadcast-pin me-2 text-primary"></i> Live Camera
              </Link>
            </li>
            
            <li className="nav-item mx-lg-3">
              <Link className="nav-link d-flex align-items-center fw-semibold text-light" to="/gallery">
                <i className="bi bi-images me-2 text-primary"></i> Gallery
              </Link>
            </li>
            
            <li className="nav-item mx-lg-3">
              <Link className="nav-link d-flex align-items-center fw-semibold text-light" to="/admin">
                <i className="bi bi-shield-lock-fill me-2 text-primary"></i> Admin
              </Link>
            </li>
          </ul>

          {/* Red Exit Button as seen in project requirements */}
          <div className="d-flex align-items-center">
            <button 
              className="btn btn-danger btn-sm fw-bold px-4 rounded-pill shadow-sm" 
              onClick={handleHardExit}
            >
              <i className="bi bi-power me-2"></i> EXIT SYSTEM
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}