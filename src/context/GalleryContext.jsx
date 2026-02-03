import { createContext, useState, useContext, useEffect, useCallback, useRef } from "react";
import { toast } from "react-toastify";

const GalleryContext = createContext();

export const GalleryProvider = ({ children }) => {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Ref to track media count to trigger "New Upload" notifications without re-renders
  const prevMediaCount = useRef(0);

  // 1. Fetch function: Gets metadata from the MySQL Backend (Module 4.2)
  const refreshGallery = useCallback(async () => {
    try {
      const response = await fetch("http://localhost:5000/photos");
      if (!response.ok) throw new Error("Server communication failed");
      
      const data = await response.json();

      // Trigger Notification if new photos arrive (Module 4.4 Live Feed)
      if (data.length > prevMediaCount.current && prevMediaCount.current !== 0) {
        toast.info("📸 New content added to the Live Gallery!", {
          position: "bottom-right",
          theme: "dark"
        });
      }

      // Update ref and state
      prevMediaCount.current = data.length;
      setMedia(data);
      setLoading(false);
    } catch (error) {
      console.error("Fetch Error:", error);
      setLoading(false);
    }
  }, []);

  // 2. Real-Time Sync: Polls MySQL every 3 seconds (Module 4.1 Wireless Bridge)
  useEffect(() => {
    // Initial fetch on mount
    refreshGallery();

    // Set up polling interval for real-time updates
    const interval = setInterval(refreshGallery, 3000);
    
    // Clean up interval on component unmount to prevent memory leaks
    return () => clearInterval(interval);
  }, [refreshGallery]);

  // 3. Admin Control: Delete from DB & Local Folder (Module 4.5)
  const deleteMedia = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/photos/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        // Optimistic UI update: Remove from local state immediately
        setMedia((prev) => prev.filter((item) => item.id !== id));
        toast.error("Item permanently removed.");
      } else {
        toast.warning("Failed to delete from server.");
      }
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Connection error during deletion.");
    }
  };

  // 4. Manual Refresh Trigger for new uploads
  const addMedia = () => {
    refreshGallery();
  };

  return (
    <GalleryContext.Provider 
      value={{ 
        media, 
        loading, 
        addMedia, 
        deleteMedia, 
        refreshGallery 
      }}
    >
      {children}
    </GalleryContext.Provider>
  );
};

// Custom hook for easy access to the gallery state
export const useGallery = () => {
  const context = useContext(GalleryContext);
  if (!context) {
    throw new Error("useGallery must be used within a GalleryProvider");
  }
  return context;
};

/*import { createContext, useState, useContext, useEffect } from "react";
import { db } from "../firebase"; // Ensure this points to your firebase.js
import { 
  collection, 
  onSnapshot, 
  query, 
  orderBy, 
  addDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp 
} from "firebase/firestore";

const GalleryContext = createContext();

export const GalleryProvider = ({ children }) => {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. REAL-TIME LISTENER: Syncs with Firestore automatically
  useEffect(() => {
    // This query fetches the 'media' collection ordered by time
    const q = query(collection(db, "media"), orderBy("timestamp", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
      }));
      setMedia(items);
      setLoading(false);
    });

    // Cleanup listener on unmount
    return () => unsubscribe();
  }, []);

  // 2. ADD MEDIA: Saves to the Mumbai database
  const addMedia = async (url, type = "photo") => {
    try {
      await addDoc(collection(db, "media"), {
        url,
        type,
        timestamp: serverTimestamp(),
      });
    } catch (error) {
      console.error("Error adding document: ", error);
    }
  };

  // 3. DELETE MEDIA: Removes from cloud using document ID
  const deleteMedia = async (id) => {
    try {
      await deleteDoc(doc(db, "media", id));
    } catch (error) {
      console.error("Error deleting document: ", error);
    }
  };

  return (
    <GalleryContext.Provider value={{ media, addMedia, deleteMedia, loading }}>
      {children}
    </GalleryContext.Provider>
  );
};

export const useGallery = () => {
  const context = useContext(GalleryContext);
  if (!context) {
    throw new Error("useGallery must be used within a GalleryProvider");
  }
  return context;
};*/