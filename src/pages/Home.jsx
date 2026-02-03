import React from 'react';

const Home = () => {
  return (
    <div className="container py-5 text-center">
      <div className="mb-4">
        <i className="bi bi-camera-reels text-primary display-1"></i>
      </div>
      <h1 className="fw-bold display-4">Live Gallery</h1>
      <p className="text-muted lead mb-5">
        Capture, record, and manage live event moments in real time.
      </p>

      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-4 p-4 text-start bg-light">
            <div className="d-flex align-items-center mb-3">
              <i className="bi bi-check-circle-fill text-success me-3 fs-4"></i>
              <span className="fw-semibold">Live camera streaming</span>
            </div>
            <div className="d-flex align-items-center mb-3">
              <i className="bi bi-check-circle-fill text-success me-3 fs-4"></i>
              <span className="fw-semibold">Video recording & Smart compression</span>
            </div>
            <div className="d-flex align-items-center">
              <i className="bi bi-check-circle-fill text-success me-3 fs-4"></i>
              <span className="fw-semibold">Admin control & Metadata indexing</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;