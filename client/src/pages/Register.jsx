import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: "", ...(name === "password" ? { confirm: "" } : {}) }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const nextErrors = {};
    const name = form.name.trim();
    const email = form.email.trim();
    if (!name) nextErrors.name = "Full name is required.";
    if (!email) nextErrors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email address.";
    if (!form.password) nextErrors.password = "Password is required.";
    else if (form.password.length < 8) nextErrors.password = "Password must be at least 8 characters.";
    if (!form.confirm) nextErrors.confirm = "Please confirm your password.";
    else if (form.password !== form.confirm) nextErrors.confirm = "Passwords do not match.";
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    try {
      setLoading(true);
      const res = await registerUser({ name, email, password: form.password });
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
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <h2>Create account</h2>
          <p className="muted">Start organising your day</p>

          <label><span>Full name <span className="required-mark">*</span></span>
            <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required
              aria-invalid={!!fieldErrors.name} aria-describedby={fieldErrors.name ? "register-name-error" : undefined}
              className={fieldErrors.name ? "auth-input-invalid" : ""} />
            {fieldErrors.name && <span className="auth-field-error" id="register-name-error">{fieldErrors.name}</span>}
          </label>
          <label><span>Email <span className="required-mark">*</span></span>
            <input type="email" name="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required
              aria-invalid={!!fieldErrors.email} aria-describedby={fieldErrors.email ? "register-email-error" : undefined}
              className={fieldErrors.email ? "auth-input-invalid" : ""} />
            {fieldErrors.email && <span className="auth-field-error" id="register-email-error">{fieldErrors.email}</span>}
          </label>
          <label><span>Password <span className="required-mark">*</span></span>
            <div className="auth-password-wrap">
              <input type={showPassword ? "text" : "password"} name="password" placeholder="Min 8 characters" value={form.password} onChange={handleChange} required
                aria-invalid={!!fieldErrors.password} aria-describedby={fieldErrors.password ? "register-password-error" : undefined}
                className={fieldErrors.password ? "auth-input-invalid" : ""} />
              <button type="button" className="auth-password-toggle" onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}>
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {fieldErrors.password && <span className="auth-field-error" id="register-password-error">{fieldErrors.password}</span>}
          </label>
          <label><span>Confirm password <span className="required-mark">*</span></span>
            <div className="auth-password-wrap">
              <input type={showConfirmPassword ? "text" : "password"} name="confirm" value={form.confirm} onChange={handleChange} required
                aria-invalid={!!fieldErrors.confirm} aria-describedby={fieldErrors.confirm ? "register-confirm-error" : undefined}
                className={fieldErrors.confirm ? "auth-input-invalid" : ""} />
              <button type="button" className="auth-password-toggle" onClick={() => setShowConfirmPassword((visible) => !visible)}
                aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}>
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>
            {fieldErrors.confirm && <span className="auth-field-error" id="register-confirm-error">{fieldErrors.confirm}</span>}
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