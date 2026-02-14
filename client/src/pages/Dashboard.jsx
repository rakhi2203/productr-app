import Sidebar from "../components/sidebar";
import Header from "../components/Header";
import ProductList from "../components/ProductList";
import "../dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main">
        <Header title="Products" />
        <ProductList />
      </div>
    </div>
  );
}
