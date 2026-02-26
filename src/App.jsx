import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useState, useEffect, useRef } from "react";

import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Home from "./components/Home";

import "./App.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(true);
  const [search, setSearch] = useState("");
  const [likedSongs, setLikedSongs] = useState([]);

  const audioRef = useRef(null);

  // ✅ Auto Login After Refresh
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <Router>
      <div className={`app ${darkMode ? "dark" : "light"}`}>

        {/* Navbar only if logged in */}
        {user && (
          <Navbar
            search={search}
            setSearch={setSearch}
            likedSongs={likedSongs}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            handleLogout={handleLogout}
          />
        )}

        <Routes>
          {/* Redirect root */}
          <Route path="/" element={<Navigate to="/login" />} />

          {/* Login */}
          <Route
            path="/login"
            element={
              user ? (
                <Navigate to="/home" />
              ) : (
                <Login setUser={setUser} />
              )
            }
          />

          {/* Signup */}
          <Route
            path="/signup"
            element={
              user ? (
                <Navigate to="/home" />
              ) : (
                <Signup setUser={setUser} />
              )
            }
          />

          {/* Protected Home */}
          <Route
            path="/home"
            element={
              user ? (
                <Home
                  search={search}
                  likedSongs={likedSongs}
                  setLikedSongs={setLikedSongs}
                />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
        </Routes>
      </div>
    </Router>
  );
}