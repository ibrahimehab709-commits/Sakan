import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { API_URL, getToken, getUser } from "../api.js";

// heart icon: filled when the listing is saved
function HeartIcon({ filled }) {
  return (
    <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
    </svg>
  );
}

function Listings() {
  const [listings, setListings] = useState([]);
  const [error, setError] = useState("");
  const user = getUser();
  const isStudent = user && user.role === "student";

  // ids of the listings this student has saved
  const [savedIds, setSavedIds] = useState([]);

  // filters: the area can also come from the search box on the home page
  const [searchParams] = useSearchParams();
  const [area, setArea] = useState(searchParams.get("area") || "");
  const [maxPrice, setMaxPrice] = useState("");
  const [rooms, setRooms] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/listings`)
      .then((res) => res.json())
      .then((data) => setListings(data))
      .catch(() => setError("Could not load listings"));

    // a student also loads their favourites, to know which hearts are filled
    if (isStudent) {
      fetch(`${API_URL}/favourites`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      })
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) setSavedIds(data.map((fav) => fav._id));
        });
    }
  }, [isStudent]);

  // save or remove a listing straight from its card
  const toggleFavourite = async (id) => {
    const isSaved = savedIds.includes(id);
    const res = await fetch(`${API_URL}/favourites/${id}`, {
      method: isSaved ? "DELETE" : "POST",
      headers: { Authorization: `Bearer ${getToken()}` },
    });

    if (res.ok) {
      setSavedIds(isSaved ? savedIds.filter((savedId) => savedId !== id) : [...savedIds, id]);
    }
  };

  // keep only the listings that match the filters
  const filtered = listings.filter((listing) => {
    if (area && !listing.area.toLowerCase().includes(area.toLowerCase())) return false;
    if (maxPrice && listing.price > Number(maxPrice)) return false;
    if (rooms && listing.rooms < Number(rooms)) return false;
    return true;
  });

  return (
    <main className="page">
      <h2>Available listings</h2>
      <p>Apartments near campus, straight from their owners.</p>
      {user && user.role === "owner" && (
        <Link to="/create-listing" className="btn">Add a listing</Link>
      )}

      <div className="filters">
        <label>
          Area
          <input placeholder="Any area" value={area} onChange={(e) => setArea(e.target.value)} />
        </label>
        <label>
          Max price (EGP)
          <input
            type="number"
            min="0"
            placeholder="Any"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </label>
        <label>
          Rooms
          <select value={rooms} onChange={(e) => setRooms(e.target.value)}>
            <option value="">Any</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
          </select>
        </label>
      </div>

      {error && <p className="error">{error}</p>}
      {!error && (
        <p className="results-count">
          {filtered.length} {filtered.length === 1 ? "apartment" : "apartments"} found
        </p>
      )}

      <div className="grid">
        {filtered.map((listing) => {
          const isSaved = savedIds.includes(listing._id);

          return (
            <div key={listing._id} className="card">
              <div className="card-photo">
                {listing.imageUrl ? (
                  <img src={listing.imageUrl} alt={listing.title} />
                ) : (
                  <div className="no-photo">No photo yet</div>
                )}
                <span className="price-badge">
                  {listing.price} EGP <small>/ month</small>
                </span>
                {isStudent && (
                  <button
                    className={isSaved ? "fav-btn saved" : "fav-btn"}
                    onClick={() => toggleFavourite(listing._id)}
                    title={isSaved ? "Remove from favourites" : "Save to favourites"}
                    aria-label={isSaved ? "Remove from favourites" : "Save to favourites"}
                  >
                    <HeartIcon filled={isSaved} />
                  </button>
                )}
              </div>
              <h3>
                <Link to={`/listings/${listing._id}`}>{listing.title}</Link>
              </h3>
              <p>{listing.area} - {listing.address}</p>
              <div className="tags">
                <span className="tag">{listing.rooms} {listing.rooms === 1 ? "room" : "rooms"}</span>
                <span className="tag">by {listing.owner?.name}</span>
              </div>
              <Link to={`/listings/${listing._id}`} className="btn">View details</Link>
            </div>
          );
        })}
      </div>
    </main>
  );
}

export default Listings;