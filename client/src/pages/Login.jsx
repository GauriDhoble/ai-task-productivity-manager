import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setLoading(true);
      const res = await loginUser(form);
      login(res.data.user, res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-brand">
        <div className="logo">TaskFlow AI</div>
        <h1>Plan less.<br />Finish more.</h1>
        <p>Track tasks, see progress and let AI break big goals into small steps.</p>
      </div>
      <div className="auth-form-wrap">
        <form className="auth-form" onSubmit={handleSubmit}>
          <h2>Welcome back</h2>
          <p className="muted">Log in to your account</p>

          <label>Email
            <input type="email" name="email" placeholder="you@example.com"
              value={form.email} onChange={handleChange} required />
          </label>
          <label>Password
            <input type="password" name="password" placeholder="Min 8 characters"
              value={form.password} onChange={handleChange} required />
          </label>

          {error && <p className="error-text">{error}</p>}

          <button className="btn-primary" disabled={loading}>
            {loading ? "Logging in..." : "Log in"}
          </button>
          <p className="muted center">New here? <Link to="/register">Create an account</Link></p>
        </form>
      </div>
    </div>
  );
}