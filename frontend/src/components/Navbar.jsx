import { Link, useNavigate } from "react-router-dom";
import { getUser, logout } from "../api.js";

function Navbar() {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">Sakan</Link>
      <div className="nav-links">
        <Link to="/listings">Listings</Link>
        {user && user.role === "owner" && (
          <>
            <Link to="/my-listings">My listings</Link>
            <Link to="/incoming-requests">Requests</Link>
          </>
        )}
        {user && user.role === "student" && (
          <>
            <Link to="/favourites">Favourites</Link>
            <Link to="/my-requests">My requests</Link>
          </>
        )}
        {user ? (
          <>
            <span>Hi, {user.name}</span>
            <button onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/login">Log in</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
