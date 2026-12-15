import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((current) => ({ ...current, [e.target.name]: e.target.value }));
    setFieldErrors((current) => ({ ...current, [e.target.name]: "" }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const nextErrors = {};
    const email = form.email.trim();
    if (!email) nextErrors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email address.";
    if (!form.password) nextErrors.password = "Password is required.";
    else if (form.password.length < 8) nextErrors.password = "Password must be at least 8 characters.";
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    try {
      setLoading(true);
      const res = await loginUser({ email, password: form.password });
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
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <h2>Welcome back</h2>
          <p className="muted">Log in to your account</p>

          <label><span>Email <span className="required-mark">*</span></span>
            <input type="email" name="email" placeholder="you@example.com"
              value={form.email} onChange={handleChange} required aria-invalid={!!fieldErrors.email}
              aria-describedby={fieldErrors.email ? "login-email-error" : undefined}
              className={fieldErrors.email ? "auth-input-invalid" : ""} />
            {fieldErrors.email && <span className="auth-field-error" id="login-email-error">{fieldErrors.email}</span>}
          </label>
          <label><span>Password <span className="required-mark">*</span></span>
            <div className="auth-password-wrap">
              <input type={showPassword ? "text" : "password"} name="password" placeholder="Min 8 characters"
                value={form.password} onChange={handleChange} required aria-invalid={!!fieldErrors.password}
                aria-describedby={fieldErrors.password ? "login-password-error" : undefined}
                className={fieldErrors.password ? "auth-input-invalid" : ""} />
              <button type="button" className="auth-password-toggle" onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}>
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {fieldErrors.password && <span className="auth-field-error" id="login-password-error">{fieldErrors.password}</span>}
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