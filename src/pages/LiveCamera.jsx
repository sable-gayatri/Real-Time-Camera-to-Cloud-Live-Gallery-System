import { useRef, useState } from "react";
import { useGallery } from "../context/GalleryContext";
import { toast } from "react-toastify";

export default function LiveCamera() {
  const { refreshGallery } = useGallery();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const mediaRecorder = useRef(null);
  
  const [stream, setStream] = useState(null);
  const [recording, setRecording] = useState(false);
  const [statusMessage, setStatusMessage] = useState(""); 
  const chunks = useRef([]);

  const showNotification = (msg) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(""), 3000); 
  };

  // 1. Initialize Hardware
  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (videoRef.current) videoRef.current.srcObject = mediaStream;
      setStream(mediaStream);
      showNotification("📷 Camera is now Live");
    } catch (err) {
      toast.error("Camera access denied.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
      if (videoRef.current) videoRef.current.srcObject = null;
      showNotification("Camera Offline");
    }
  };

  // 2. Capture and Upload Photo (Module 4.1 Wireless Bridge)
  const capturePhoto = async () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const now = new Date().toLocaleString();

    if (canvas && video) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      // Professional Watermark
      ctx.font = "24px Arial";
      ctx.fillStyle = "yellow";
      ctx.fillText(now, 20, canvas.height - 30);
      
      // Convert Canvas to Blob for Server Upload
      canvas.toBlob(async (blob) => {
        const file = new File([blob], `capture-${Date.now()}.jpg`, { type: "image/jpeg" });
        const formData = new FormData();
        formData.append('photo', file);

        try {
          const res = await fetch('http://localhost:5000/upload', { method: 'POST', body: formData });
          if (res.ok) {
            showNotification("📸 Photo synced to Gallery!");
            refreshGallery(); // Trigger UI Update
          }
        } catch (err) {
          toast.error("Server sync failed.");
        }
      }, 'image/jpeg');
    }
  };

  // 3. Record and Upload Video (Module 4.1)
  const startRecording = () => {
    chunks.current = [];
    mediaRecorder.current = new MediaRecorder(stream, { mimeType: "video/webm" });
    mediaRecorder.current.ondataavailable = (e) => chunks.current.push(e.data);
    
    mediaRecorder.current.onstop = async () => {
      const blob = new Blob(chunks.current, { type: "video/webm" });
      const file = new File([blob], `video-${Date.now()}.webm`, { type: "video/webm" });
      
      const formData = new FormData();
      formData.append('photo', file); // 'photo' matches the Multer key in server.js

      try {
        const res = await fetch('http://localhost:5000/upload', { method: 'POST', body: formData });
        if (res.ok) {
          showNotification("🎥 Video saved to Live Feed!");
          refreshGallery(); // Sync Gallery
        }
      } catch (err) {
        toast.error("Video sync failed.");
      }
    };
    
    mediaRecorder.current.start();
    setRecording(true);
    showNotification("🔴 Recording Started");
  };

  const stopRecording = () => {
    if (mediaRecorder.current) {
      mediaRecorder.current.stop();
      setRecording(false);
    }
  };

  return (
    <div className="container text-center py-5 position-relative">
      <h2 className="mb-4 fw-bold text-primary">Live Event Capture</h2>

      {statusMessage && (
        <div className="alert alert-info position-fixed top-0 start-50 translate-middle-x mt-3 shadow-lg fw-bold" 
             style={{ zIndex: 1050, minWidth: "320px", borderTop: "4px solid #0dcaf0" }}>
          {statusMessage}
        </div>
      )}

      <div className="bg-dark rounded shadow mx-auto mb-4 position-relative border border-secondary overflow-hidden" 
           style={{ maxWidth: "700px" }}>
        <video ref={videoRef} autoPlay playsInline muted className="w-100 h-auto" />
        
        {recording && (
          <div className="position-absolute top-0 start-0 m-3">
            <span className="badge bg-danger d-flex align-items-center gap-2 p-2 shadow pulse-animation">
              <span className="spinner-grow spinner-grow-sm text-light"></span>
              REC
            </span>
          </div>
        )}
      </div>

      <canvas ref={canvasRef} style={{ display: "none" }}></canvas>

      <div className="d-flex justify-content-center gap-3">
        {!stream ? (
          <button className="btn btn-primary btn-lg px-5 shadow rounded-pill" onClick={startCamera}>Start Camera</button>
        ) : (
          <>
            <button className="btn btn-info px-4 shadow rounded-pill fw-bold" onClick={capturePhoto}>Take Photo</button>
            {!recording ? (
              <button className="btn btn-success px-4 shadow rounded-pill fw-bold" onClick={startRecording}>Record Video</button>
            ) : (
              <button className="btn btn-danger px-4 shadow rounded-pill fw-bold" onClick={stopRecording}>Stop Recording</button>
            )}
            <button className="btn btn-outline-secondary px-4 shadow rounded-pill" onClick={stopCamera}>Close</button>
          </>
        )}
      </div>
      
      <style>{`
        .pulse-animation { animation: pulse 1.5s infinite; }
        @keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }
      `}</style>
    </div>
  );
}