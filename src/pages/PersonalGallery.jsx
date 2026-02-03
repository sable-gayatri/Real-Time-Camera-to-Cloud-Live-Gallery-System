import React, { useEffect, useState } from 'react';
import { useGallery } from "../context/GalleryContext";
import { Link } from "react-router-dom";

export default function PersonalGallery() {
  const { media } = useGallery();
  const [loading, setLoading] = useState(true);

  // Phase 2 Logic: Simulating the retrieval of the 3 matches identified in Admin logs
  const matchedPhotos = media.slice(0, 3); 

  useEffect(() => {
    // Simulate a brief delay while "AI Engine" confirms the face ID
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="d-flex flex-column justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-primary mb-3" role="status"></div>
        <h5 className="fw-bold text-muted">Retrieving your AI Matches...</h5>
      </div>
    );
  }

  return (
    <div className="container py-5 min-vh-100">
      {/* Module 4.4 & Phase 2 Branding */}
      <div className="text-center mb-5">
        <h2 className="fw-bold text-dark">Your Personal Gallery</h2>
        <p className="text-muted">
          Our AI identified <strong>{matchedPhotos.length} photos</strong> of you from the event.
        </p>
        <div className="d-flex justify-content-center gap-2">
          <button className="btn btn-primary rounded-pill px-4 shadow-sm" onClick={() => window.print()}>
            <i className="bi bi-cloud-arrow-down-fill me-2"></i> Download All
          </button>
          <Link to="/gallery" className="btn btn-outline-secondary rounded-pill px-4">
            View Full Event
          </Link>
        </div>
      </div>

      <div className="row g-4">
        {matchedPhotos.length > 0 ? (
          matchedPhotos.map((photo, index) => (
            <div key={index} className="col-md-4 col-sm-6">
              <div className="card border-0 shadow rounded-4 overflow-hidden position-relative h-100">
                {/* AI Matching Badge - Matches Admin Portal Status */}
                <div className="position-absolute top-0 start-0 m-3">
                  <span className="badge bg-success shadow-sm px-3 py-2">
                    <i className="bi bi-magic me-1"></i> AI MATCHED
                  </span>
                </div>
                
                <img 
                  src={photo.url} 
                  className="card-img-top" 
                  alt="Matched Guest" 
                  style={{height: '350px', objectFit: 'cover'}} 
                />
                
                <div className="card-body bg-white d-flex justify-content-between align-items-center p-3">
                  <div>
                    <small className="text-muted d-block">Module 5: Personal Delivery</small>
                    <span className="fw-bold small">{photo.timestamp}</span>
                  </div>
                  <a href={photo.url} download className="btn btn-sm btn-light border rounded-circle">
                    <i className="bi bi-download text-primary"></i>
                  </a>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-5">
            <div className="p-5 bg-light rounded-5 border border-dashed">
              <i className="bi bi-person-bounding-box display-1 text-muted mb-3 d-block"></i>
              <h3>No Matches Found Yet</h3>
              <p className="text-muted">The AI is still scanning the live feed. Check back in a moment!</p>
              <Link to="/find-my-photos" className="btn btn-primary rounded-pill mt-2">Re-upload Selfie</Link>
            </div>
          </div>
        )}
      </div>

      {/* Footer Branding for Mobile View */}
      <div className="mt-5 pt-5 text-center border-top">
        <small className="text-muted">Powered by LiveGallery AI Media Engine</small>
      </div>
    </div>
  );
}