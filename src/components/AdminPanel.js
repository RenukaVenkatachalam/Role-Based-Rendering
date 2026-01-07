import React from "react";  
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();

  if (user.role === "admin") {
    return <h2>Welcome Admin! You have full access.</h2>;
  }

  return <h2>Welcome User! You have limited access.</h2>;
};

export default Dashboard;
