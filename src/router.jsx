import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import LiveCamera from "./pages/LiveCamera";
import Gallery from "./pages/Gallery";
import AdminDashboard from "./pages/Admin";
import GuestUpload from "./pages/GuestUpload"; 
import PersonalGallery from "./pages/PersonalGallery"; // Final Import for Phase 2
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

/**
 * DashboardLayout (Core Module 4.5): 
 * Wraps the protected modules with the Black Navbar and White Background.
 */
const DashboardLayout = () => (
  <div className="bg-white min-vh-100 d-flex flex-column text-dark">
    <Navbar />
    <main className="flex-grow-1">
      <Outlet />
    </main>
    <Footer />
  </div>
);

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      { index: true, element: <Home /> }, 
      { path: "camera", element: <LiveCamera /> },       // Module 4.1: Camera Integration
      { path: "gallery", element: <Gallery /> },         // Module 4.4: Public Gallery
      { path: "admin", element: <AdminDashboard /> },     // Module 4.5: Admin Dashboard
      { path: "find-my-photos", element: <GuestUpload /> }, // Phase 2: Selfie Upload
      { path: "my-gallery", element: <PersonalGallery /> }, // Phase 2: AI Matched Results
    ],
  },
  {
    path: "*",
    element: <Navigate to="/login" replace />,
  },
]);

export default router;