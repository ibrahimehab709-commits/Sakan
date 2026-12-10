import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL, getToken } from "../api.js";

function Favourites() {
  const [favourites, setFavourites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // load the student's saved listings when the page opens
  useEffect(() => {
    fetch(`${API_URL}/favourites`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Could not load favourites");
        setFavourites(data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // remove one listing, then take it off the page
  const removeFavourite = async (listingId) => {
    setError("");
    try {
      const res = await fetch(`${API_URL}/favourites/${listingId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Could not remove listing");

      setFavourites(favourites.filter((listing) => listing._id !== listingId));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="page">
      <h2>My favourites</h2>
      {error && <p className="error">{error}</p>}
      {loading && <p>Loading...</p>}
      {!loading && favourites.length === 0 && (
        <p>
          You have not saved any listings yet. <Link to="/listings">Browse listings</Link>
        </p>
      )}

      {favourites.map((listing) => (
        <div key={listing._id} className="card">
          <h3>{listing.title}</h3>
          <p>{listing.area} - {listing.address}</p>
          <p>{listing.price} EGP / month - {listing.rooms} rooms</p>
          {listing.isRented && <p className="error">This apartment is now rented</p>}
          <Link to={`/listings/${listing._id}`} className="btn">View</Link>{" "}
          <button onClick={() => removeFavourite(listing._id)}>Remove</button>
        </div>
      ))}
    </main>
  );
}

export default Favourites;
