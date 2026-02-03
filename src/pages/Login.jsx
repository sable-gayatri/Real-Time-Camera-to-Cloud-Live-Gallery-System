import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // Move from Login to Dashboard
    navigate("/"); 
  };

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="card shadow-lg border-0 p-5 rounded-4 text-center" style={{ maxWidth: "420px", width: "100%" }}>
        <div className="mb-4">
          <i className="bi bi-camera-reels-fill text-primary" style={{ fontSize: "3.5rem" }}></i>
        </div>
        <h2 className="fw-bold text-dark mb-4">Admin Portal</h2>
        <form onSubmit={handleLoginSubmit}>
          <input type="email" className="form-control mb-3 py-2" placeholder="Email Address" required />
          <input type="password" className="form-control mb-4 py-2" placeholder="Password" required />
          <button type="submit" className="btn btn-primary w-100 py-2 fw-bold shadow-sm">
            SIGN IN
          </button>
        </form>
      </div>
    </div>
  );
};

// Crucial: This export fixes your 'router.jsx' error
export default Login;