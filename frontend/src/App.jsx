import { useEffect, useState } from "react";
import Login from "./auth/Login";
import Navbar from "./components/Navbar";

import StudentDashboard from "./pages/StudentDashboard";
import ProfessorDashboard from "./pages/ProfessorDashboard";
import AdminDashboard from "./pages/AdminDashboard";

export default function App() {
  const [token, setToken] = useState(undefined);
  const [user, setUser] = useState(undefined);

  // Load auth ONLY once on mount
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.log("Corrupted user in localStorage");
        localStorage.clear();
      }
    } else {
      setToken(null);
      setUser(null);
    }
  }, []);

  const setAuth = (token, user) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    setToken(token);
    setUser(user);
  };

  const logout = () => {
    localStorage.clear();
    setToken(null);
    setUser(null);
  };

  // 🔥 IMPORTANT: WAIT until state is loaded
  if (token === undefined || user === undefined) {
    return <div style={{ padding: 20 }}>Loading...</div>;
  }

  // Not logged in
  if (!token || !user) {
    return <Login setAuth={setAuth} />;
  }

  return (
    <div>
      <Navbar user={user} logout={logout} />

      {user?.role === "student" && (
        <StudentDashboard token={token} user={user} />
      )}

      {user?.role === "professor" && (
        <ProfessorDashboard token={token} user={user} />
      )}

      {user?.role === "admin" && (
        <AdminDashboard token={token} user={user} />
      )}
    </div>
  );
}