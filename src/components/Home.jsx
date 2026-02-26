import { useEffect, useState } from "react";
import "./Home.css";

export default function Home({ search, playSong }) {
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/songs")
      .then((res) => res.json())
      .then((data) => setSongs(data));
  }, []);

  const filteredSongs = songs.filter((song) =>
    song.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="premium-home">

      {/* Animated Banner */}
      <div className="premium-banner">
        <h1>Listen Now</h1>
        <p>Experience music in a whole new way</p>
      </div>

      {/* Section */}
      <div className="premium-section">
        <h2>Top Picks For You</h2>

        <div className="premium-scroll">
          {filteredSongs.map((song, index) => (
            <div
              key={song._id}
              className="premium-card"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => playSong(song)}
            >
              <img src={song.image} alt={song.title} />
              <div className="premium-info">
                <h4>{song.title}</h4>
                <p>{song.artist}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}