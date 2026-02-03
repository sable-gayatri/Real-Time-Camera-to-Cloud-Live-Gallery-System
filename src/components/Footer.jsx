import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-dark text-white py-5 mt-auto border-top border-secondary">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-3">
            <h5 className="text-primary fw-bold">LiveGallery Cloud</h5>
            <p className="small text-secondary mt-3">
              A real-time photography & videography cloud platform.
              Automatically transfer captured content instantly.
            </p>
          </div>
          <div className="col-lg-2">
            <h6 className="fw-bold small text-uppercase mb-3">Core Modules</h6>
            <ul className="list-unstyled small text-secondary">
              <li className="mb-2">Camera Integration</li>
              <li className="mb-2">Live Gallery Feed</li>
              <li className="mb-2">Admin Portal</li>
              <li className="mb-2">Processing Engine</li>
            </ul>
          </div>
          <div className="col-lg-3">
            <h6 className="fw-bold small text-uppercase mb-3">Infrastructure Status</h6>
            <ul className="list-unstyled small">
              <li className="mb-2"><i className="bi bi-circle-fill text-success me-2 tiny"></i> Cloud Sync: Active</li>
              <li className="mb-2"><i className="bi bi-circle-fill text-success me-2 tiny"></i> Wireless Bridge: Stable</li>
              <li className="mb-2"><i className="bi bi-circle-fill text-success me-2 tiny"></i> CDN Distribution: Online</li>
            </ul>
          </div>
          <div className="col-lg-4">
            <h6 className="fw-bold small text-uppercase mb-3">Advanced Features (Phase 2)</h6>
            <div className="badge bg-secondary mb-3 px-3 py-2">Phase 2 Active</div>
            <ul className="list-unstyled small text-secondary">
              <li className="mb-2">AI Face Detection</li>
              <li className="mb-2">Guest Selfie Matching</li>
              <li className="mb-2">QR-Based Access</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}