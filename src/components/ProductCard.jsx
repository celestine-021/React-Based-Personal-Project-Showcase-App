import { Link } from "react-router-dom";

function ProductCard({ product, onDelete }) {
  return (
    <div className="card">
      <h3>{product.name}</h3>
      <p>Ksh {product.price}</p>

      <Link to={`/edit/${product.id}`}>
        <button>Edit</button>
      </Link>

      <button className="delete" onClick={() => onDelete(product.id)}>
        Delete
      </button>
    </div>
  );
}

export default ProductCard;