import React, { useState, useMemo } from "react";
import { useGallery } from "../context/GalleryContext";
import { 
  FaHeart, FaDownload, FaShareAlt, FaTrash, 
  FaWhatsapp, FaFacebook, FaInstagram, FaSnapchat, FaTimes 
} from "react-icons/fa";

export default function Gallery() {
  const { media, deleteMedia, loading } = useGallery();
  
  // State for Navigation and Interactivity
  const [activeFolder, setActiveFolder] = useState("all"); 
  const [favorites, setFavorites] = useState(new Set());
  const [downloadedItems, setDownloadedItems] = useState(new Set());
  const [sharedItems, setSharedItems] = useState(new Set());
  
  // State for Share Modal
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // Filter logic based on active folder
  const filteredMedia = useMemo(() => {
    switch (activeFolder) {
      case "liked":
        return media.filter((item) => favorites.has(item.id));
      case "downloaded":
        return media.filter((item) => downloadedItems.has(item.id));
      case "shared":
        return media.filter((item) => sharedItems.has(item.id));
      default:
        return media;
    }
  }, [media, activeFolder, favorites, downloadedItems, sharedItems]);

  // Interaction Handlers
  const toggleLike = (id) => {
    const newFavs = new Set(favorites);
    newFavs.has(id) ? newFavs.delete(id) : newFavs.add(id);
    setFavorites(newFavs);
  };

  const handleDownload = async (url, id) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `event-capture-${id}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
      setDownloadedItems((prev) => new Set(prev).add(id));
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  // Social Share Logic
  const openShareOptions = (item) => {
    setSelectedItem(item);
    setShowShareModal(true);
  };

  const shareToPlatform = (platform) => {
    if (!selectedItem) return;
    
    const message = encodeURIComponent(`Check out my photo from #TechExpo2026!`);
    const shareUrl = encodeURIComponent(selectedItem.url);

    const links = {
      whatsapp: `https://api.whatsapp.com/send?text=${message}%20${shareUrl}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
      instagram: `https://www.instagram.com/`, 
      snapchat: `https://www.snapchat.com/scan?attachmentUrl=${shareUrl}`
    };

    setSharedItems((prev) => new Set(prev).add(selectedItem.id));
    window.open(links[platform], '_blank');
    setShowShareModal(false);
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3 text-muted">Synchronizing with live event feed...</p>
      </div>
    );
  }

  return (
    <div className="container py-5 min-vh-100">
      {/* Header & Folder Navigation */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-5 gap-3">
        <div>
          <h2 className="fw-bold text-gradient mb-0">Event Gallery</h2>
          <p className="text-muted small">Viewing: {activeFolder.toUpperCase()}</p>
        </div>

        <div className="btn-group p-1 bg-light rounded-pill shadow-sm">
          {['all', 'liked', 'downloaded', 'shared'].map((folder) => (
            <button 
              key={folder}
              className={`btn rounded-pill px-3 ${activeFolder === folder ? 'btn-primary' : 'btn-light'}`}
              onClick={() => setActiveFolder(folder)}
            >
              {folder.charAt(0).toUpperCase() + folder.slice(1)} 
              {folder === 'liked' && ` (${favorites.size})`}
              {folder === 'shared' && ` (${sharedItems.size})`}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      {filteredMedia.length === 0 ? (
        <div className="text-center text-muted mt-5 py-5 border rounded-4 bg-light shadow-sm">
          <div className="display-1 mb-3">📂</div>
          <h4 className="fw-bold">No photos found</h4>
          <button className="btn btn-primary mt-2" onClick={() => setActiveFolder('all')}>View All</button>
        </div>
      ) : (
        <div className="row g-4">
          {filteredMedia.map((item) => (
            <div key={item.id} className="col-lg-4 col-md-6 col-sm-12">
              <div className="card h-100 shadow-lg border-0 gallery-card overflow-hidden rounded-4">
                <div className="position-relative media-container bg-dark d-flex align-items-center justify-content-center">
                  <img src={item.url} className="card-img-top gallery-img" alt="Event" style={{ height: "320px", objectFit: "cover" }} />
                  
                  {/* Overlay Controls */}
                  <div className="gallery-overlay d-flex justify-content-center align-items-center gap-3">
                    <button className={`btn btn-light rounded-circle p-3 ${favorites.has(item.id) ? 'text-danger' : 'text-dark'}`} onClick={() => toggleLike(item.id)}><FaHeart /></button>
                    <button className={`btn btn-light rounded-circle p-3 ${downloadedItems.has(item.id) ? 'text-success' : 'text-dark'}`} onClick={() => handleDownload(item.url, item.id)}><FaDownload /></button>
                    <button className={`btn btn-light rounded-circle p-3 ${sharedItems.has(item.id) ? 'text-info' : 'text-dark'}`} onClick={() => openShareOptions(item)}><FaShareAlt /></button>
                    <button className="btn btn-danger rounded-circle p-3" onClick={() => deleteMedia(item.id)}><FaTrash /></button>
                  </div>
                </div>
                <div className="card-body bg-white border-top text-center">
                   <span className="text-primary fw-bold">#TechExpo2026</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Share Modal */}
      {showShareModal && (
        <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.7)'}}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content rounded-4 border-0">
              <div className="modal-header border-0 pb-0">
                <button className="btn-close" onClick={() => setShowShareModal(false)}></button>
              </div>
              <div className="modal-body text-center p-4">
                <h4 className="fw-bold mb-4">Share to Social Media</h4>
                <div className="d-flex justify-content-around">
                  <div className="share-icon-wrapper" onClick={() => shareToPlatform('whatsapp')}>
                    <div className="share-icon bg-success"><FaWhatsapp /></div>
                    <span>WhatsApp</span>
                  </div>
                  <div className="share-icon-wrapper" onClick={() => shareToPlatform('facebook')}>
                    <div className="share-icon bg-primary"><FaFacebook /></div>
                    <span>Facebook</span>
                  </div>
                  <div className="share-icon-wrapper" onClick={() => shareToPlatform('instagram')}>
                    <div className="share-icon bg-danger"><FaInstagram /></div>
                    <span>Instagram</span>
                  </div>
                  <div className="share-icon-wrapper" onClick={() => shareToPlatform('snapchat')}>
                    <div className="share-icon bg-warning text-dark"><FaSnapchat /></div>
                    <span>Snapchat</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .text-gradient { background: linear-gradient(45deg, #2563eb, #7c3aed); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .gallery-card { transition: all 0.3s ease; }
        .gallery-card:hover { transform: translateY(-10px); }
        .gallery-overlay { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.4); opacity: 0; transition: 0.3s; backdrop-filter: blur(2px); }
        .media-container:hover .gallery-overlay { opacity: 1; }
        .share-icon-wrapper { cursor: pointer; transition: transform 0.2s; }
        .share-icon-wrapper:hover { transform: scale(1.1); }
        .share-icon { width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 1.5rem; margin: 0 auto 10px; }
      `}</style>
    </div>
  );
}