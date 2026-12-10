import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API_URL, getToken } from "../api.js";

function EditListing() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");

  // load the listing so the form starts with its current details
  useEffect(() => {
    fetch(`${API_URL}/listings/${id}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Could not load listing");
        setForm({
          title: data.title,
          area: data.area,
          address: data.address,
          price: data.price,
          rooms: data.rooms,
          description: data.description || "",
          imageUrl: data.imageUrl || "",
          isRented: data.isRented,
        });
      })
      .catch((err) => setError(err.message));
  }, [id]);

  // text fields use value, the checkbox uses checked
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(`${API_URL}/listings/${id}`, {
        method: "PUT",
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
      if (!res.ok) throw new Error(data.message || "Could not save changes");

      navigate("/my-listings");
    } catch (err) {
      setError(err.message);
    }
  };

  // show Loading until the listing arrives
  if (!form) {
    return (
      <main className="page">
        {error ? <p className="error">{error}</p> : <p>Loading...</p>}
      </main>
    );
  }

  return (
    <main className="page">
      <form className="form" onSubmit={handleSubmit}>
        <h2>Edit listing</h2>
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

        <label className="checkbox">
          <input name="isRented" type="checkbox" checked={form.isRented} onChange={handleChange} />
          Rented
        </label>

        <button type="submit">Save changes</button>
      </form>
    </main>
  );
}

export default EditListing;