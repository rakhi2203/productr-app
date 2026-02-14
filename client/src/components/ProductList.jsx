import { useEffect,useState } from "react";
import api from "../api";
import ProductCard from "./ProductCard";
import Header from "./Header";

export default function ProductList(){

  const [products,setProducts]=useState([]);

  const fetchProducts=async()=>{
    const res=await api.get("/products");
    setProducts(res.data);
  };

  useEffect(()=>{
    fetchProducts();
  },[]);

  return(
    <>
      <Header refresh={fetchProducts}/>

      <div className="products">

        {products.map(p=>
          <ProductCard key={p._id} product={p}/>
        )}

      </div>
    </>
  );
}
