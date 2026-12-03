import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL, saveLogin } from "../api.js";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.message);
        return;
      }

      saveLogin(data.token, data.user);
      navigate("/");
    } catch (err) {
      setError("Could not reach the server");
    }
  };

  return (
    <main className="page">
      <form className="form" onSubmit={handleSubmit}>
        <h2>Log in</h2>
        {error && <p className="error">{error}</p>}

        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        <button type="submit">Log in</button>
        <p>
          No account yet? <Link to="/register">Register</Link>
        </p>
      </form>
    </main>
  );
}

export default Login;
