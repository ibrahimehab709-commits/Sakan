import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getUser, logout } from "../api.js";

// Sakan logo: a house with a keyhole, "the key to your new home"
function Logo() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id="sakanLogo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff7a59" />
          <stop offset="1" stopColor="#f2545b" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#sakanLogo)" />
      <path d="M10 19.5 20 11l10 8.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.5 17.5V29h13V17.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinejoin="round" />
      <circle cx="20" cy="22" r="2.2" fill="#fff" />
      <path d="M20 24v5" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function Navbar() {
  const navigate = useNavigate();
  const user = getUser();

  // start with the theme the user chose last time, or light
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  // every time the theme changes: put it on <html> and remember it
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <Logo />
        Sakan
      </Link>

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

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          title={theme === "light" ? "Night mode" : "Light mode"}
          aria-label={theme === "light" ? "Switch to night mode" : "Switch to light mode"}
        >
          {theme === "light" ? <MoonIcon /> : <SunIcon />}
        </button>

        {user ? (
          <>
            <span>Hi, {user.name}</span>
            <button onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/login">Log in</Link>
            <Link to="/register" className="btn">Sign up</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;