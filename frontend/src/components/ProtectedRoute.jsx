import { Navigate } from "react-router-dom";
import { getToken } from "../api.js";

// Wrap any page that needs a logged-in user:
// <Route path="/my-listings" element={<ProtectedRoute><MyListings /></ProtectedRoute>} />
function ProtectedRoute({ children }) {
  if (!getToken()) {
    return <Navigate to="/login" />;
  }
  return children;
}

export default ProtectedRoute;
