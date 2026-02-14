import { useState } from "react";
import api from "./api";
import "./modal.css";

export default function EditProduct({ product, close, refresh }) {
  const [data, setData] = useState(product);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(
    product.image ? `http://localhost:5000/uploads/${product.image}` : null
  );

  const submit = async () => {
    const formData = new FormData();

    Object.keys(data).forEach((key) => {
      formData.append(key, data[key]);
    });

    if (image) {
      formData.append("image", image);
    }

    await api.put(`/products/${product._id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    refresh();
    close();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>Edit Product</h3>

        <label>Product Name</label>
        <input
          value={data.productName}
          onChange={(e) =>
            setData({ ...data, productName: e.target.value })
          }
        />

        <label>Category</label>
        <input
          value={data.category}
          onChange={(e) =>
            setData({ ...data, category: e.target.value })
          }
        />

        <div className="row">
          <div>
            <label>Price</label>
            <input
              value={data.price}
              onChange={(e) =>
                setData({ ...data, price: e.target.value })
              }
            />
          </div>
          <div>
            <label>Quantity</label>
            <input
              value={data.quantity}
              onChange={(e) =>
                setData({ ...data, quantity: e.target.value })
              }
            />
          </div>
        </div>

        <label>Description</label>
        <textarea
          value={data.description}
          onChange={(e) =>
            setData({ ...data, description: e.target.value })
          }
        />

        <label>Update Image</label>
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
          <button className="cancel" onClick={close}>
            Cancel
          </button>
          <button className="save" onClick={submit}>
            Update
          </button>
        </div>
      </div>
    </div>
  );
}
