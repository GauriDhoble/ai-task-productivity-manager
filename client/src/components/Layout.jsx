import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ConfirmModal from "./ConfirmModal";

export default function Layout() {
  const { user, logout } = useAuth();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">TaskFlow AI</div>
        <nav className="nav">
          <NavLink to="/dashboard" className="nav-link">Dashboard</NavLink>
          <NavLink to="/tasks" className="nav-link">All tasks</NavLink>
          <NavLink to="/settings" className="nav-link">Settings</NavLink>
        </nav>
        <div className="sidebar-user">
          <span>{user.name}</span>
          <button className="link-btn" onClick={() => setShowLogoutModal(true)}>Logout</button>
        </div>
      </aside>
      <main className="content">
        <Outlet />
      </main>
      {showLogoutModal && (
        <ConfirmModal
          title="Log out?"
          message="Are you sure you want to log out of your account?"
          confirmLabel="Logout"
          onConfirm={logout}
          onCancel={() => setShowLogoutModal(false)}
        />
      )}
    </div>
  );
}
