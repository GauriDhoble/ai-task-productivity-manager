import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();
  return (
    <div style={{ padding: 32 }}>
      <h1>Good morning, {user.name}</h1>
      <p>Dashboard yahan banega.</p>
      <button className="btn-primary" style={{ width: "auto" }} onClick={logout}>Logout</button>
    </div>
  );
}