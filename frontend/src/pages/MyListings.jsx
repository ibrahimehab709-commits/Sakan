import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL, getToken } from "../api.js";

function MyListings() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // load the owner's listings once, when the page opens
  useEffect(() => {
    fetch(`${API_URL}/listings/mine`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Could not load your listings");
        setListings(data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // switch a listing between rented and available
  const toggleRented = async (listing) => {
    setError("");
    try {
      const res = await fetch(`${API_URL}/listings/${listing._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ isRented: !listing.isRented }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Could not update listing");

      // replace the old listing with the updated one from the server
      setListings(listings.map((item) => (item._id === data._id ? data : item)));
    } catch (err) {
      setError(err.message);
    }
  };

  // delete a listing after the owner confirms
  const deleteListing = async (id) => {
    if (!window.confirm("Delete this listing? This cannot be undone.")) return;

    setError("");
    try {
      const res = await fetch(`${API_URL}/listings/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Could not delete listing");

      // remove it from the page without reloading
      setListings(listings.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="page">
      <h2>My listings</h2>
      <Link to="/create-listing" className="btn">Add a listing</Link>
      {error && <p className="error">{error}</p>}
      {loading && <p>Loading...</p>}
      {!loading && listings.length === 0 && <p>You have not added any listings yet.</p>}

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
          <p>Status: {listing.isRented ? "Rented" : "Available"}</p>

          <Link to={`/listings/${listing._id}/edit`} className="btn">Edit</Link>{" "}
          <button onClick={() => toggleRented(listing)}>
            {listing.isRented ? "Mark as available" : "Mark as rented"}
          </button>{" "}
          <button className="danger" onClick={() => deleteListing(listing._id)}>Delete</button>
        </div>
      ))}
    </main>
  );
}

export default MyListings;