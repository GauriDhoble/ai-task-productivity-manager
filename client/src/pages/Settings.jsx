import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { updateProfile, changePassword } from "../services/authService";

export default function Settings() {
  const { user, updateUser } = useAuth();

  // Profile form
  const [name, setName] = useState(user.name);
  const [profileMsg, setProfileMsg] = useState({ type: "", text: "" });
  const [profileSaving, setProfileSaving] = useState(false);

  // Password form
  const [pw, setPw] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [showPw, setShowPw] = useState(false);
  const [pwMsg, setPwMsg] = useState({ type: "", text: "" });
  const [pwSaving, setPwSaving] = useState(false);

  const handlePw = (e) => setPw({ ...pw, [e.target.name]: e.target.value });

  const saveProfile = async (e) => {
    e.preventDefault();
    setProfileMsg({ type: "", text: "" });
    if (!name.trim()) return setProfileMsg({ type: "error", text: "Name is required" });

    try {
      setProfileSaving(true);
      const res = await updateProfile({ name });
      updateUser(res.data.user);
      setProfileMsg({ type: "success", text: "Profile updated" });
    } catch (err) {
      setProfileMsg({ type: "error", text: err.response?.data?.message || "Could not update profile" });
    } finally {
      setProfileSaving(false);
    }
  };

  const savePassword = async (e) => {
    e.preventDefault();
    setPwMsg({ type: "", text: "" });

    if (pw.newPassword.length < 8) {
      return setPwMsg({ type: "error", text: "New password must be at least 8 characters" });
    }
    if (pw.newPassword !== pw.confirmPassword) {
      return setPwMsg({ type: "error", text: "Passwords do not match" });
    }

    try {
      setPwSaving(true);
      await changePassword(pw);
      setPw({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setPwMsg({ type: "success", text: "Password updated successfully" });
    } catch (err) {
      setPwMsg({ type: "error", text: err.response?.data?.message || "Could not update password" });
    } finally {
      setPwSaving(false);
    }
  };

  const passwordType = showPw ? "text" : "password";

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Settings</h1>
          <p className="muted">Manage your profile and password</p>
        </div>
      </div>

      <div className="settings-grid">
        <form className="settings-card" onSubmit={saveProfile}>
          <h2>Profile details</h2>

          <label>Full name
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} required />
          </label>

          <label>Email
            <input className="input" value={user.email} disabled />
            <span className="muted small">Email cannot be changed.</span>
          </label>

          {profileMsg.text && (
            <p className={profileMsg.type === "error" ? "error-text" : "success-text"}>{profileMsg.text}</p>
          )}

          <button className="btn-primary btn-auto" disabled={profileSaving}>
            {profileSaving ? "Saving..." : "Save changes"}
          </button>
        </form>

        <form className="settings-card" onSubmit={savePassword}>
          <h2>Change password</h2>

          <label>Current password
            <input className="input" type={passwordType} name="currentPassword" value={pw.currentPassword}
              onChange={handlePw} autoComplete="current-password" required />
          </label>

          <label>New password
            <input className="input" type={passwordType} name="newPassword" value={pw.newPassword}
              onChange={handlePw} placeholder="Min 8 characters" autoComplete="new-password" required />
          </label>

          <label>Confirm new password
            <input className="input" type={passwordType} name="confirmPassword" value={pw.confirmPassword}
              onChange={handlePw} autoComplete="new-password" required />
          </label>

          <label className="show-pw">
            <input type="checkbox" checked={showPw} onChange={(e) => setShowPw(e.target.checked)} />
            Show passwords
          </label>

          {pwMsg.text && (
            <p className={pwMsg.type === "error" ? "error-text" : "success-text"}>{pwMsg.text}</p>
          )}

          <button className="btn-primary btn-auto" disabled={pwSaving}>
            {pwSaving ? "Updating..." : "Update password"}
          </button>
        </form>
      </div>
    </>
  );
}