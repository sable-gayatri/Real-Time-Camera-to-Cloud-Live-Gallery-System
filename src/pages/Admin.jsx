import React, { useState, useEffect } from 'react';
import { useGallery } from "../context/GalleryContext";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const { media, deleteMedia, setMedia } = useGallery();
  const navigate = useNavigate();
  
  // 1. AI & Match State Management
  const [aiStatus, setAiStatus] = useState("STANDBY");
  const [isAiActive, setIsAiActive] = useState(false);
  const [matchCount, setMatchCount] = useState(0);
  
  // 2. Activity Logging State
  const [logs, setLogs] = useState([
    { time: "00:00:01", msg: "System Handshake Initialized" },
    { time: "00:00:02", msg: "Cloud Bridge Connected" }
  ]);

  // 3. Event Configuration
  const activeEvent = {
    name: "Real-Time Cloud Launch",
    photographer: "Gayatri",
    deviceId: "SONY-A7IV-9921",
    qrUrl: window.location.origin + "/find-my-photos" 
  };

  /**
   * AI INITIALIZATION LOGIC
   * Simulates Phase 2 processing based on system logs
   */
  const handleInitializeAI = () => {
    setAiStatus("INITIALIZING...");
    addLog("Requesting AI Engine Initialization");

    setTimeout(() => {
      setAiStatus("SCANNING FACES");
      setIsAiActive(true);
      addLog("AI Engine Active: Scanning event photos for guest matches");
      
      // Simulate finding 3 matches for Guest #104
      if (media.length > 0) {
        setTimeout(() => {
          setMatchCount(3);
          addLog("Match Found: Guest #104 identified in Gallery");
          addLog("Match Found: Guest #104 identified in Gallery");
          addLog("Match Found: Guest #104 identified in Gallery");
        }, 2000);
      }
    }, 1500);
  };

  const addLog = (message) => {
    const now = new Date().toLocaleTimeString('en-GB');
    setLogs(prev => [{ time: now, msg: message }, ...prev]);
  };

  const handleClearAll = () => {
    if (window.confirm("CRITICAL: Wipe entire Live Gallery index?")) {
      setMedia([]);
      setMatchCount(0);
      addLog("CRITICAL: Storage Index Wiped by Admin");
    }
  };

  return (
    <div className="container-fluid py-4 bg-light min-vh-100">
      {/* Header */}
      <div className="row mb-4">
        <div className="col d-flex justify-content-between align-items-center bg-white p-3 rounded shadow-sm border-bottom">
          <div>
            <h2 className="fw-bold text-dark mb-0">Admin Web Portal</h2>
            <small className="text-muted">Module 4.5: Storage & Permission Management</small>
          </div>
          <button className="btn btn-danger btn-sm px-4 rounded-pill fw-bold shadow-sm" onClick={handleClearAll} disabled={!media?.length}>
            <i className="bi bi-trash3-fill me-2"></i> Clear Live Gallery
          </button>
        </div>
      </div>

      <div className="row g-4">
        {/* LEFT: Live Upload Monitoring */}
        <div className="col-md-8">
          <div className="card shadow-sm border-0 mb-4 rounded-4 overflow-hidden">
            <div className="card-header bg-dark text-white py-3 d-flex justify-content-between align-items-center">
              <span><i className="bi bi-activity me-2 text-primary"></i> Live Upload Monitoring</span>
              <span className="badge bg-primary px-3">{media?.length || 0} Total Items</span>
            </div>
            <div className="card-body bg-white">
              <div className="d-flex justify-content-between align-items-center mb-4 p-3 bg-white border-bottom border-primary border-3">
                <div>
                  <h6 className="mb-0 fw-bold">{activeEvent.name}</h6>
                  <small className="text-muted">Photographer: <span className="text-primary fw-semibold">{activeEvent.photographer}</span></small>
                </div>
                <div className="text-end text-danger animate-pulse small fw-bold">● LIVE SYNCING</div>
              </div>
              
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead className="table-light small text-muted text-uppercase">
                    <tr><th>Source Device</th><th>Status</th><th>Last Activity</th><th className="text-end">Action</th></tr>
                  </thead>
                  <tbody>
                    {media?.length > 0 ? (
                      <tr>
                        <td><strong>{activeEvent.deviceId}</strong><br/><small className="text-muted">Wireless Bridge</small></td>
                        <td><span className="badge bg-success-subtle text-success border border-success px-2 py-1">CONNECTED</span></td>
                        <td>{media[media.length - 1].timestamp}</td>
                        <td className="text-end">
                          <button className="btn btn-sm btn-outline-danger border-0" onClick={() => deleteMedia(media.length - 1)}>
                            <i className="bi bi-x-circle-fill fs-5"></i>
                          </button>
                        </td>
                      </tr>
                    ) : (
                      <tr><td colSpan="4" className="text-center py-5 text-muted">No active uploads detected. Module 4.1 Standby.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Module 4.4: QR Code Access */}
          <div className="card shadow-sm border-0 rounded-4 p-4 bg-white">
            <div className="row align-items-center">
              <div className="col-auto">
                <div className="bg-dark p-2 rounded shadow-sm" style={{width: '120px', height: '120px'}}>
                   <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${activeEvent.qrUrl}`} 
                    alt="Guest Access QR" 
                    className="img-fluid"
                   />
                </div>
              </div>
              <div className="col">
                <h5 className="fw-bold mb-1">Guest QR Access</h5>
                <p className="text-muted small mb-2">Show this to guests for instant face-matching registration.</p>
                <div className="input-group input-group-sm">
                  <input type="text" className="form-control bg-light border-0" value={activeEvent.qrUrl} readOnly />
                  <button className="btn btn-primary px-3" onClick={() => {navigator.clipboard.writeText(activeEvent.qrUrl); alert("Link Copied!")}}>Copy Link</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: AI Control & Architecture Logs */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 border-top border-primary border-4 mb-4 rounded-4">
            <div className="card-header bg-white fw-bold py-3">AI Guest Selfie Matching</div>
            <div className="card-body">
              <button className={`btn w-100 mb-2 py-2 fw-bold shadow-sm ${isAiActive ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={handleInitializeAI} disabled={isAiActive}>
                <i className={`bi ${isAiActive ? 'bi-cpu-fill' : 'bi-cpu'} me-2`}></i>
                {isAiActive ? aiStatus : "Initialize AI Engine"}
              </button>

              {matchCount > 0 && (
                <div className="animate__animated animate__fadeIn">
                  <div className="alert alert-success py-2 text-center small border-0 fw-bold mb-3 animate__animated animate__headShake">
                    <i className="bi bi-magic me-2"></i> {matchCount} AI Match Found!
                  </div>
                  
                  {/* NEW: View Gallery Button for testing */}
                  <button 
                    className="btn btn-dark w-100 btn-sm rounded-pill py-2 shadow-sm fw-bold"
                    onClick={() => navigate('/my-gallery')}
                  >
                    <i className="bi bi-eye-fill me-2"></i> View Guest #104 Gallery
                  </button>
                </div>
              )}
            </div>
          </div>
          
          <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
            <div className="card-header bg-dark text-white fw-bold py-3">System Architecture Logs</div>
            <div className="card-body py-2 small">
              <ul className="list-group list-group-flush">
                <li className="list-group-item d-flex justify-content-between px-0 border-0"><span className="text-muted">Wireless Bridge:</span><span className="text-success fw-bold">STABLE</span></li>
                <li className="list-group-item d-flex justify-content-between px-0 border-0"><span className="text-muted">Storage:</span><span className="text-primary fw-bold text-uppercase small">AWS S3/CDN</span></li>
                <li className="list-group-item d-flex justify-content-between px-0 border-0"><span className="text-muted">Processing:</span><span className="fw-bold text-dark small text-uppercase">Compression ON</span></li>
                <li className="list-group-item d-flex justify-content-between px-0 border-0"><span className="text-muted">Face Matching:</span><span className={`fw-bold ${isAiActive ? 'text-success' : 'text-warning'}`}>{aiStatus}</span></li>
              </ul>
            </div>
            <div className="card-footer bg-light border-0 py-3">
              <div className="small text-muted fw-bold mb-2">Activity and usage logs</div>
              <div className="bg-white p-2 border rounded shadow-inner" style={{maxHeight: '120px', overflowY: 'auto', fontSize: '11px', fontFamily: 'monospace'}}>
                {logs.map((log, i) => <div key={i} className="mb-1 text-dark"><span className="text-muted">[{log.time}]</span> {log.msg}</div>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}