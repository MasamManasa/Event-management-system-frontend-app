import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div style={{
      width: "260px",
      height: "100vh",
      background: "#1e3a8a",
      color: "white",
      padding: "30px"
    }}>
      <h2 style={{ marginBottom: "40px" }}>Event Manager</h2>

      <p>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          Dashboard
        </Link>
      </p>

      <p>
        <Link to="/events" style={{ color: "white", textDecoration: "none" }}>
          Upcoming Events
        </Link>
      </p>
    </div>
  );
}

export default Sidebar;