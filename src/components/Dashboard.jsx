import bgImage from "../assets/dashboard-bg.jpg";

export default function Dashboard() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "40px",
        color: "white",
      }}
    >
      <h1>Dashboard 🎧</h1>
      <p>Welcome to your music dashboard</p>
    </div>
  );
}
