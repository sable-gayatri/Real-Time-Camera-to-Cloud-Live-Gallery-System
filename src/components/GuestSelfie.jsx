import React, { useRef, useState, useCallback } from "react";
import Webcam from "react-webcam";
import "./GuestSelfie.css";

const GuestSelfie = () => {
  const webcamRef = useRef(null);
  const fileInputRef = useRef(null);
  const [capturedImg, setCapturedImg] = useState(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // Constraints for the front-facing camera
  const videoConstraints = {
    width: 720,
    height: 720,
    facingMode: "user",
  };

  // --- Handlers ---

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCapturedImg(reader.result);
        setIsCameraOpen(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const capture = useCallback(() => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      setCapturedImg(imageSrc);
      setIsCameraOpen(false);
    }
  }, [webcamRef]);

  const sendToServer = async () => {
    if (!capturedImg) return;

    setIsUploading(true);
    try {
      // Example API call to your Node.js backend
      const response = await fetch("http://localhost:5000/api/upload-selfie", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: capturedImg }),
      });

      const data = await response.json();
      if (response.ok) {
        alert("Selfie processed! Finding your gallery...");
        // Redirect or update UI here
      } else {
        alert("Upload failed: " + data.message);
      }
    } catch (error) {
      console.error("Error uploading image:", error);
      alert("Server connection error.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="portal-container">
      <div className="guest-card">
        <div className="card-header">
          <div className="user-icon">👤</div>
          <h2>AI Guest Portal</h2>
          <p>Phase 2: Personal Gallery System</p>
        </div>

        <div className="card-body">
          {/* 1. INITIAL STATE: CHOICE */}
          {!isCameraOpen && !capturedImg && (
            <div className="action-selection">
              <h3>Find Your Photos</h3>
              <p>Take a selfie or upload a photo to instantly find your professional gallery.</p>
              
              <div className="button-group">
                <button className="btn-take-selfie" onClick={() => setIsCameraOpen(true)}>
                  📸 Use Camera
                </button>
                
                <button className="btn-upload-alt" onClick={handleUploadClick}>
                  📁 Upload Photo
                </button>
                
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/*" 
                  style={{ display: 'none' }} 
                />
              </div>
            </div>
          )}

          {/* 2. CAMERA STATE */}
          {isCameraOpen && (
            <div className="camera-wrapper">
              <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                videoConstraints={videoConstraints}
                className="webcam-frame"
                mirrored={true}
              />
              <div className="camera-btns">
                <button className="btn-snap" onClick={capture}>Capture</button>
                <button className="btn-close" onClick={() => setIsCameraOpen(false)}>Cancel</button>
              </div>
            </div>
          )}

          {/* 3. PREVIEW & CONFIRM STATE */}
          {capturedImg && (
            <div className="preview-box">
              <h3>Is this you?</h3>
              <div className="img-container">
                <img src={capturedImg} alt="Captured" className="preview-img" />
              </div>
              
              <div className="button-group">
                <button 
                  className="btn-confirm" 
                  onClick={sendToServer} 
                  disabled={isUploading}
                >
                  {isUploading ? "Searching..." : "Search My Photos"}
                </button>
                
                <button 
                  className="btn-retry" 
                  onClick={() => { setCapturedImg(null); setIsCameraOpen(true); }}
                  disabled={isUploading}
                >
                  Retake
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GuestSelfie;