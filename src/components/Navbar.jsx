import { useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({
  search,
  setSearch,
  likedSongs,
  darkMode,
  setDarkMode,
  handleLogout,
}) {
  const navigate = useNavigate();

  return (
    <div className="premium-navbar">

      {/* LEFT SECTION */}
      <div className="nav-left">

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>

        <div className="logo" onClick={() => navigate("/home")}>
          Beat<span>Wave</span>
        </div>

      </div>

      {/* CENTER SEARCH */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search music..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* RIGHT SECTION */}
      <div className="nav-right">

        <div className="liked-badge">
          ❤️ {likedSongs.length}
        </div>

        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "🌙" : "☀"}
        </button>

      </div>

    </div>
  );
}