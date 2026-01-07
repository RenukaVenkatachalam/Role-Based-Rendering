import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [role, setRole] = useState("");
  const { login } = useAuth();

  const handleLogin = () => {
    if (!role) {
      alert("Please select a role");
      return;
    }
    login(role);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Select Your Role</h2>

      <label>
        <input
          type="radio"
          value="admin"
          checked={role === "admin"}
          onChange={(e) => setRole(e.target.value)}
        />
        Admin
      </label>
      <br />

      <label>
        <input
          type="radio"
          value="user"
          checked={role === "user"}
          onChange={(e) => setRole(e.target.value)}
        />
        User
      </label>

      <br /><br />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
