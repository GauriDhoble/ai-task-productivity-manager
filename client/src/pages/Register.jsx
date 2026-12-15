import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) return setError("Passwords do not match");

    try {
      setLoading(true);
      const { name, email, password } = form;
      const res = await registerUser({ name, email, password });
      login(res.data.user, res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page reverse">
      <div className="auth-form-wrap">
        <form className="auth-form" onSubmit={handleSubmit}>
          <h2>Create account</h2>
          <p className="muted">Start organising your day</p>

          <label>Full name
            <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
          </label>
          <label>Email
            <input type="email" name="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
          </label>
          <label>Password
            <input type="password" name="password" placeholder="Min 8 characters" value={form.password} onChange={handleChange} required />
          </label>
          <label>Confirm password
            <input type="password" name="confirm" value={form.confirm} onChange={handleChange} required />
          </label>

          {error && <p className="error-text">{error}</p>}

          <button className="btn-primary" disabled={loading}>
            {loading ? "Creating..." : "Sign up"}
          </button>
          <p className="muted center">Already registered? <Link to="/login">Log in</Link></p>
        </form>
      </div>
      <div className="auth-brand">
        <h1>Your tasks,<br />your pace.</h1>
        <p>Priorities, deadlines, categories and AI-made action steps in one place.</p>
      </div>
    </div>
  );
}