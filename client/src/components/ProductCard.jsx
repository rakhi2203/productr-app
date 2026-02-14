import api from "../api";

export default function ProductCard({ product, onDelete }) {
  const toggleStatus = async () => {
    try {
      await api.put(`/products/${product._id}/toggle`);
      onDelete();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteProduct = async () => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await api.delete(`/products/${product._id}`);
      onDelete();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="card">
      <img
        src={`http://localhost:5000/uploads/${product.image}`}
        alt={product.name}
      />

      <h3>{product.name}</h3>
      <p>₹ {product.price}</p>

      <div className="actions">
        <button onClick={toggleStatus}>
          {product.isPublished ? "Unpublish" : "Publish"}
        </button>

        <button onClick={deleteProduct} className="danger">
          Delete
        </button>
      </div>
    </div>
  );
}
