import { Link } from "react-router-dom";

function PostCard({ product, onDelete }) {
  return (
    <div className="card">
      <h3>{product.name}</h3>
      <p>Price: Ksh {product.price}</p>

      <div style={{ display: "flex", gap: "10px" }}>
        <Link to={`/edit/${product.id}`}>
          <button style={{ background: "blue" }}>Edit</button>
        </Link>

        <button onClick={() => onDelete(product.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default PostCard;