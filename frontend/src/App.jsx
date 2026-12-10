import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Home from "./pages/Home.jsx";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import Listings from "./pages/Listings.jsx";
import CreateListing from "./pages/CreateListing.jsx";
import IncomingRequests from "./IncomingRequests";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/incoming-requests" element={<IncomingRequests />} />
        <Route path="/listings" element={<Listings />} />
        <Route path="/create-listing" element={<ProtectedRoute><CreateListing /></ProtectedRoute>} />
      </Routes>
    </>
  );
}

export default App;