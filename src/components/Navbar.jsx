import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar">
      <h2 className="logo">BookUsNow</h2>

      <div className="nav-links">
        <a href="#">Live shows</a>
        <a href="#">Movies</a>
        <a href="#">Events</a>
      </div>

      <div>
        <Link to="/login">Login</Link>
      </div>
    </div>
  );
}