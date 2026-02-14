import { useState } from "react";
import AddProductModal from "./AddProductModal";

export default function Header({ refresh }){

  const [open,setOpen]=useState(false);

  return(
    <>
      <div className="header">

        <h1>Products</h1>

        <button onClick={()=>setOpen(true)}>
          + Add Product
        </button>

      </div>

      {open &&
        <AddProductModal
          onClose={()=>setOpen(false)}
          onAdded={refresh}
        />
      }
    </>
  );
}
