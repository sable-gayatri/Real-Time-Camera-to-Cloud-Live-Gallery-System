import React, { useState, useEffect } from 'react';
import { useGallery } from '../context/GalleryContext';
import { FaDatabase, FaCamera, FaUserPlus, FaHistory, FaCloudUploadAlt } from 'react-icons/fa';

const AdminDashboard = () => {
  const { media, deleteMedia } = useGallery(); // Fetching live media from MySQL via Context
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  const [activePhotographers, setActivePhotographers] = useState([
    { id: 1, name: "Sony-Alpha-7", status: "Online" },
    { id: 2, name: "Canon-EOS-R", status: "Idle" }
  ]);

  // 1. Live Clock Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Calculate Storage Usage (Mock logic for Module 4.5)
  const storageUsed = (media.length * 2.5).toFixed(1); // Assuming 2.5MB per photo

  return (
    <div className="admin-container min-vh-100 bg-dark text-white p-4">
      {/* 4.5 Header Section */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Live Event Control Center</h1>
          <p className="text-secondary small">System Architecture: Cloud Sync Active | {currentTime}</p>
        </div>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-primary btn-sm"><FaUserPlus /> Onboard Photographer</button>
          <button className="btn btn-primary btn-sm">Create New Event</button>
        </div>
      </div>

      {/* 4.5 Stats Grid */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card bg-secondary bg-opacity-10 border-0 p-3">
            <div className="d-flex align-items-center gap-3">
              <div className="p-3 bg-primary bg-opacity-10 rounded text-primary"><FaCloudUploadAlt size={24} /></div>
              <div>
                <small className="text-secondary d-block">Live Media</small>
                <span className="h4 fw-bold">{media.length}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-secondary bg-opacity-10 border-0 p-3">
            <div className="d-flex align-items-center gap-3">
              <div className="p-3 bg-info bg-opacity-10 rounded text-info"><FaDatabase size={24} /></div>
              <div>
                <small className="text-secondary d-block">Storage Used</small>
                <span className="h4 fw-bold">{storageUsed} MB</span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-secondary bg-opacity-10 border-0 p-3">
            <div className="d-flex align-items-center gap-3">
              <div className="p-3 bg-success bg-opacity-10 rounded text-success"><FaCamera size={24} /></div>
              <div>
                <small className="text-secondary d-block">Active Bridges</small>
                <span className="h4 fw-bold">{activePhotographers.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Left Column: Media Stream (Module 4.4 Feed) */}
        <div className="col-lg-8">
          <div className="bg-secondary bg-opacity-10 p-4 rounded border border-secondary shadow-lg mb-4">
            <h5 className="mb-4 text-primary d-flex align-items-center gap-2">
              <span className="live-dot"></span> Live Upload Stream
            </h5>
            <div className="row g-2 overflow-auto" style={{ maxHeight: '600px' }}>
              {media.length === 0 ? (
                <div className="col-12 text-center py-5 text-secondary">Awaiting first shutter click...</div>
              ) : (
                media.map((item) => (
                  <div key={item.id} className="col-md-3 col-6">
                    <div className="position-relative group rounded overflow-hidden">
                      <img 
                        src={item.url} 
                        alt="Live Feed" 
                        className="img-fluid rounded border border-secondary" 
                        style={{ height: '150px', width: '100%', objectFit: 'cover' }} 
                      />
                      <button 
                        onClick={() => deleteMedia(item.id)}
                        className="btn btn-danger btn-sm position-absolute top-0 end-0 m-1 opacity-0 group-hover-visible"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column: System Logs & Onboarding (Module 4.5) */}
        <div className="col-lg-4">
          {/* Photographer Management */}
          <div className="bg-secondary bg-opacity-10 p-4 rounded border border-secondary mb-4">
            <h6 className="text-uppercase small fw-bold text-secondary mb-3">Live Device Bridges</h6>
            {activePhotographers.map(dev => (
              <div key={dev.id} className="d-flex justify-content-between align-items-center mb-2 p-2 bg-dark rounded">
                <span className="small">{dev.name}</span>
                <span className={`badge ${dev.status === 'Online' ? 'bg-success' : 'bg-warning'} x-small`}>
                  {dev.status}
                </span>
              </div>
            ))}
          </div>

          {/* Activity Logs */}
          <div className="bg-secondary bg-opacity-10 p-4 rounded border border-secondary">
            <h6 className="text-uppercase small fw-bold text-secondary mb-3"><FaHistory className="me-2"/> Activity Logs</h6>
            <div className="log-list small text-secondary">
              <div className="border-bottom border-secondary py-2">
                <span className="text-info">12:01:45</span> - New upload from CAMERA-01
              </div>
              <div className="border-bottom border-secondary py-2">
                <span className="text-info">11:58:10</span> - Firebase sync stable
              </div>
              <div className="border-bottom border-secondary py-2">
                <span className="text-info">11:55:02</span> - Storage threshold checked: OK
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .live-dot {
          height: 10px; width: 10px; background: #00ff00; border-radius: 50%; display: inline-block;
          animation: blink 1.5s infinite;
        }
        @keyframes blink { 0% { opacity: 1; } 50% { opacity: 0.3; } 100% { opacity: 1; } }
        .group:hover .group-hover-visible { opacity: 1 !important; }
        .x-small { font-size: 0.65rem; }
      `}</style>
    </div>
  );
};

export default AdminDashboard;