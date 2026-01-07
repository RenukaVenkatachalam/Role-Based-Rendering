import React from "react";
import { useAuth } from "./context/AuthContext";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import Dashboard from "./components/AdminPanel";

const App = () => {
  const { user } = useAuth();

  return (
    <>
      <Navbar />
      {!user ? <Login /> : <Dashboard />}
    </>
  );
};

export default App;
