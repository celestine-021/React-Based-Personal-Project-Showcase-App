import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "20px", padding: "10px", background: "#222", color: "white" }}>
      <Link to="/">Home</Link>
      <Link to="/projects">Projects</Link>
      <Link to="/add">Add Project</Link>
    </nav>
  );
}

export default Navbar;