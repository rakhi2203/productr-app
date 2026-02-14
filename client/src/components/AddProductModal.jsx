import { useState } from "react";
import api from "../api";

export default function AddProductModal({ onClose, onAdded }) {

  const [form, setForm] = useState({
    name: "",
    type: "",
    sku: "",
    image: null
  });

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setForm({ ...form, image: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const submit = async () => {

    const data = new FormData();
    data.append("name", form.name);
    data.append("type", form.type);
    data.append("sku", form.sku);
    data.append("image", form.image);

    await api.post("/products", data);

    onAdded();     // refresh list
    onClose();     // close modal
  };

  return (
    <div className="modalOverlay">

      <div className="modalBox">

        <h2>Add Product</h2>

        <input
          placeholder="Product Name"
          name="name"
          onChange={handleChange}
        />

        <input
          placeholder="Product Type"
          name="type"
          onChange={handleChange}
        />

        <input
          placeholder="SKU"
          name="sku"
          onChange={handleChange}
        />

        <input
          type="file"
          name="image"
          onChange={handleChange}
        />

        <div className="modalBtns">
          <button onClick={submit}>Save</button>
          <button onClick={onClose}>Cancel</button>
        </div>

      </div>

    </div>
  );
}
