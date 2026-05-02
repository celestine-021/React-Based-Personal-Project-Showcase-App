import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="sidebar">
      <h2>Admin Panel</h2>

      <Link to="/">Dashboard</Link>
      <Link to="/products">Products</Link>
      <Link to="/add">Add Product</Link>
    </div>
  );
}

export default Navbar;