import { useState } from "react";
import api from "../api";
import "./modal.css";

export default function EditProductModal({ product, onClose, refresh }) {
  const [form, setForm] = useState({ ...product });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await api.put(`/products/${product._id}`, form);
    refresh();
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Edit Product</h3>

        <input
          name="productName"
          value={form.productName}
          onChange={handleChange}
          placeholder="Product Name"
        />

        <input
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
        />

        <input
          name="imageUrl"
          value={form.imageUrl}
          onChange={handleChange}
          placeholder="Image URL"
        />

        <input
          name="category"
          value={form.category || ""}
          onChange={handleChange}
          placeholder="Category"
        />

        <div className="modal-actions">
          <button onClick={handleSubmit}>Update</button>
          <button onClick={onClose} className="cancel">Cancel</button>
        </div>
      </div>
    </div>
  );
}
