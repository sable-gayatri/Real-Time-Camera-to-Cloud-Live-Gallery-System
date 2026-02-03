/*import { BrowserRouter } from "react-router-dom";
import Router from "./router";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { GalleryProvider } from "./context/GalleryContext";

export default function App() {
  return (
    <GalleryProvider>
      <BrowserRouter>
        <Navbar />
        <Router />
        <Footer />
      </BrowserRouter>
    </GalleryProvider>
  );
}*/
import { RouterProvider } from "react-router-dom";
import router from "./router"; 
import { GalleryProvider } from "./context/GalleryContext";

// 4.4 Real-time Notifications Setup
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function App() {
  return (
    <GalleryProvider>
      {/* 1. RouterProvider: Handles the Layout, Navbar, and Footer defined in router.jsx.
          2. ToastContainer: Required to display "New Photo" alerts and "Admin Delete" feedback.
      */}
      
      <RouterProvider router={router} />

      {/* 4.4 Live Notification Component */}
      <ToastContainer 
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark" 
      />
    </GalleryProvider>
  );
}