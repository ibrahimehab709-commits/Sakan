import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL, getUser } from "../api.js";

function Listings() {
  const [listings, setListings] = useState([]);
  const [error, setError] = useState("");
  const user = getUser();

  useEffect(() => {
    fetch(`${API_URL}/listings`)
      .then((res) => res.json())
      .then((data) => setListings(data))
      .catch(() => setError("Could not load listings"));
  }, []);

  return (
    <main className="page">
      <h2>Available listings</h2>
      {user && user.role === "owner" && (
        <Link to="/create-listing" className="btn">Add a listing</Link>
      )}
      {error && <p className="error">{error}</p>}
      {!error && listings.length === 0 && <p>No listings yet.</p>}

      {listings.map((listing) => (
        <div key={listing._id} className="card">
          {listing.imageUrl && (
            <img
              src={listing.imageUrl}
              alt={listing.title}
              style={{ width: "100%", maxWidth: "400px", borderRadius: "8px" }}
            />
          )}
          <h3>{listing.title}</h3>
          <p>{listing.area} - {listing.address}</p>
          <p>{listing.price} EGP / month - {listing.rooms} rooms</p>
          {listing.description && <p>{listing.description}</p>}
          <p>Owner: {listing.owner?.name}</p>
          <Link to={`/listings/${listing._id}`} className="btn">View details</Link>
        </div>
      ))}
    </main>
  );
}

export default Listings;