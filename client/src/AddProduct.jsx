import { useState } from "react";
import api from "./api";
import "./modal.css";

export default function AddProduct({ close, refresh }) {
  const [data, setData] = useState({
    productName: "",
    category: "",
    price: "",
    quantity: "",
    description: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const submit = async () => {
    const formData = new FormData();

    Object.keys(data).forEach((key) => {
      formData.append(key, data[key]);
    });

    if (image) {
      formData.append("image", image);
    }

    await api.post("/products", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    refresh();
    close();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>Add Product</h3>

        <label>Product Name</label>
        <input onChange={(e) => setData({ ...data, productName: e.target.value })} />

        <label>Category</label>
        <input onChange={(e) => setData({ ...data, category: e.target.value })} />

        <div className="row">
          <div>
            <label>Price</label>
            <input onChange={(e) => setData({ ...data, price: e.target.value })} />
          </div>
          <div>
            <label>Quantity</label>
            <input onChange={(e) => setData({ ...data, quantity: e.target.value })} />
          </div>
        </div>

        <label>Description</label>
        <textarea onChange={(e) => setData({ ...data, description: e.target.value })} />

        <label>Upload Product Image</label>

        <div className="upload-box">
          <input
            type="file"
            onChange={(e) => {
              setImage(e.target.files[0]);
              setPreview(URL.createObjectURL(e.target.files[0]));
            }}
          />
          {preview && <img src={preview} className="preview" />}
        </div>

        <div className="modal-actions">
          <button className="cancel" onClick={close}>Cancel</button>
          <button className="save" onClick={submit}>Save</button>
        </div>
      </div>
    </div>
  );
}
