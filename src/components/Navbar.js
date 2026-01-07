import React from "react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <nav style={{ padding: "10px", background: "#1e293b", color: "white" }}>
      <span style={{ marginRight: "20px" }}>
        Role: {user.role.toUpperCase()}
      </span>
      <button onClick={logout}>Logout</button>
    </nav>
  );
};

export default Navbar;
