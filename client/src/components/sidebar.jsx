import { NavLink } from "react-router-dom";
import "./sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Productr</h2>

      <NavLink to="/products">Home</NavLink>
      <NavLink to="/published">Published</NavLink>
      <NavLink to="/unpublished">Unpublished</NavLink>
      <NavLink to="/add">Add Product</NavLink>
    </div>
  );
}

<button
  onClick={() => {
    localStorage.clear();
    window.location.href = "/login";
  }}
  style={{
    marginTop: "auto",
    padding: "10px",
    background: "#ef4444",
    border: "none",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer"
  }}
>
  Logout
</button>
