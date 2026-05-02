import { useParams } from "react-router-dom";
import { useState } from "react";

function EditProduct() {
  const { id } = useParams();
  const [price, setPrice] = useState("");

  function updateProduct() {
    fetch(`http://localhost:3000/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price }),
    });
  }

  return (
    <div>
      <h2>Edit Product</h2>

      <input
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="New Price"
      />

      <button onClick={updateProduct}>Update</button>
    </div>
  );
}

export default EditProduct;