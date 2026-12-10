import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { API_URL, getToken, getUser } from "../api.js";

function ListingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = getUser();
  const isStudent = user && user.role === "student";

  const [listing, setListing] = useState(null);
  const [saved, setSaved] = useState(false);
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // the earliest date a student can pick is today
  const today = new Date().toISOString().split("T")[0];

  // load the listing, and for a student also check if it is in their favourites
  useEffect(() => {
    fetch(`${API_URL}/listings/${id}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Could not load listing");
        setListing(data);
      })
      .catch((err) => setError(err.message));

    if (isStudent) {
      fetch(`${API_URL}/favourites`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      })
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) setSaved(data.some((fav) => fav._id === id));
        });
    }
  }, [id, isStudent]);

  // save the listing to favourites, or remove it if it is already saved
  const toggleFavourite = async () => {
    setError("");
    try {
      const res = await fetch(`${API_URL}/favourites/${id}`, {
        method: saved ? "DELETE" : "POST",
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Could not update favourites");
      setSaved(!saved);
    } catch (err) {
      setError(err.message);
    }
  };

  // Judy: send a viewing request, then go to "My requests"
  const sendRequest = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${API_URL}/requests`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ listingId: id, preferredDate, message }),
      });
      const data = await res.json();

      // for example 400 "You already have a pending request for this listing"
      if (!res.ok) throw new Error(data.message || "Could not send request");

      navigate("/my-requests");
    } catch (err) {
      setError(err.message);
    }
  };

  if (!listing) {
    return (
      <main className="page">
        {error ? <p className="error">{error}</p> : <p>Loading...</p>}
      </main>
    );
  }

  const isOwner = user && listing.owner && listing.owner._id === user.id;

  return (
    <main className="page">
      <div className="card">
        {listing.imageUrl && (
          <img
            src={listing.imageUrl}
            alt={listing.title}
            style={{ width: "100%", maxWidth: "500px", borderRadius: "8px" }}
          />
        )}
        <h2>{listing.title}</h2>
        <p>{listing.area} - {listing.address}</p>
        <p>{listing.price} EGP / month - {listing.rooms} rooms</p>
        {listing.description && <p>{listing.description}</p>}
        <p>
          Owner: {listing.owner?.name}
          {listing.owner?.phone && ` - ${listing.owner.phone}`}
        </p>
        {listing.isRented && <p className="error">This apartment is rented</p>}
        {error && <p className="error">{error}</p>}

        {isStudent && (
          <button onClick={toggleFavourite}>{saved ? "Remove from favourites" : "Save"}</button>
        )}
        {isOwner && (
          <Link to={`/listings/${listing._id}/edit`} className="btn">Edit listing</Link>
        )}
        {!user && (
          <p>
            <Link to="/login">Log in</Link> as a student to save this listing or request a viewing.
          </p>
        )}
      </div>

      {isStudent && !listing.isRented && (
        <form className="form" onSubmit={sendRequest}>
          <h3>Request a viewing</h3>

          <label>Preferred date</label>
          <input
            type="date"
            min={today}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            required
          />

          <label>Message to the owner</label>
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} />

          <button type="submit">Send request</button>
        </form>
      )}
    </main>
  );
}

export default ListingDetails;
