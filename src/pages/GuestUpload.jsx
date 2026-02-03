import React, { useState, useEffect } from 'react';
import { useGallery } from "../context/GalleryContext";

export default function GuestUpload() {
  const { media } = useGallery();
  const [status, setStatus] = useState("idle"); // idle, uploading, scanning, success
  const [matchCount, setMatchCount] = useState(0);

  const handleSelfieUpload = (e) => {
    if (e.target.files.length > 0) {
      setStatus("uploading");
      
      // Simulate Module 4.3: Uploading to Cloud Processing Engine
      setTimeout(() => {
        setStatus("scanning");
        
        // Simulate the AI scanning process
        setTimeout(() => {
          // If media exists in the gallery, simulate finding matches
          if (media && media.length > 0) {
            setMatchCount(Math.floor(Math.random() * media.length) + 1);
            setStatus("success");
          } else {
            // If gallery is empty, stay in scanning mode or show standby
            setStatus("scanning");
          }
        }, 3000);
      }, 1500);
    }
  };

  return (
    <div className="container py-5 min-vh-100 d-flex align-items-center justify-content-center">
      <div className="col-md-6 col-lg-5">
        <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
          <div className="bg-dark p-4 text-center text-white">
            <i className="bi bi-person-bounding-box display-4 text-primary"></i>
            <h3 className="fw-bold mt-2">AI Guest Portal</h3>
            <p className="small text-secondary mb-0">Phase 2: Personal Gallery System</p>
          </div>

          <div className="card-body p-5 text-center bg-white">
            {status === "idle" && (
              <>
                <h5 className="fw-bold mb-3">Find Your Photos</h5>
                <p className="text-muted small mb-4">Upload a selfie to instantly find all professional photos you're in.</p>
                <label className="btn btn-primary btn-lg w-100 py-3 rounded-pill shadow fw-bold">
                  <i className="bi bi-camera-fill me-2"></i> Take / Upload Selfie
                  <input type="file" hidden accept="image/*" onChange={handleSelfieUpload} />
                </label>
              </>
            )}

            {status === "uploading" && (
              <div className="py-4">
                <div className="spinner-border text-primary mb-3" style={{width: '3rem', height: '3rem'}}></div>
                <h5 className="fw-bold">Uploading to Cloud</h5>
              </div>
            )}

            {status === "scanning" && (
              <div className="py-4">
                <div className="spinner-grow text-primary mb-3" style={{width: '3rem', height: '3rem'}}></div>
                <h5 className="fw-bold text-primary animate-pulse">AI Engine Scanning...</h5>
                <p className="text-muted small">Searching {media.length} professional photos for your face.</p>
              </div>
            )}

            {status === "success" && (
              <div className="py-4 text-success animate__animated animate__zoomIn">
                <i className="bi bi-check-circle-fill display-1"></i>
                <h5 className="fw-bold mt-3">Matches Found!</h5>
                <p className="text-muted small">AI successfully matched your face in {matchCount} photos.</p>
                <button className="btn btn-success rounded-pill px-5 py-2 fw-bold" onClick={() => window.location.href='/gallery'}>
                  View My Gallery
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}