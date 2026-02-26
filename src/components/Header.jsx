import "./App.css";

export default function Header() {
  return (
    <header className="header">
      <div className="logo">
        <div className="equalizer">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <span className="logo-text">Kabilan Music</span>
      </div>

      <nav className="nav">
        <a href="#">Home</a>
        <a href="#">Trending</a>
        <a href="#">Library</a>
      </nav>
    </header>
  );
}
