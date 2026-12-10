import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL, getToken } from "../api.js";

function CreateListing() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    area: "",
    address: "",
    price: "",
    rooms: "",
    description: "",
    imageUrl: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(`${API_URL}/listings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          rooms: Number(form.rooms),
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.message);
        return;
      }

      navigate("/my-listings");
    } catch (err) {
      setError("Could not reach the server");
    }
  };

  return (
    <main className="page">
      <form className="form" onSubmit={handleSubmit}>
        <h2>Add a new listing</h2>
        {error && <p className="error">{error}</p>}

        <label>Title</label>
        <input name="title" value={form.title} onChange={handleChange} required />

        <label>Area</label>
        <input name="area" value={form.area} onChange={handleChange} required />

        <label>Address</label>
        <input name="address" value={form.address} onChange={handleChange} required />

        <label>Monthly price (EGP)</label>
        <input name="price" type="number" min="0" value={form.price} onChange={handleChange} required />

        <label>Rooms</label>
        <input name="rooms" type="number" min="1" value={form.rooms} onChange={handleChange} required />

        <label>Description</label>
        <textarea name="description" value={form.description} onChange={handleChange} />

        <label>Image URL</label>
        <input name="imageUrl" type="url" placeholder="https://..." value={form.imageUrl} onChange={handleChange} />

        <button type="submit" className="btn">Add listing</button>
      </form>
    </main>
  );
}

export default CreateListing;