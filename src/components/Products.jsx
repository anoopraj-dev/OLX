import React, { useEffect, useState } from "react";
import { products as mockProducts } from "../mockData";
import { Link } from "react-router-dom";
import { useSearch } from "../contexts/SearchContext";

const Products = () => {
  const [products, setProducts] = useState([]);

  const {searchQuery} = useSearch();

  useEffect(() => {
    if(!searchQuery){
      setProducts(mockProducts)
    }else{
      const regex = new RegExp(searchQuery,'i');
      const result = mockProducts.filter(product=>regex.test(product.productName));
      setProducts(result);
    }
    
  }, [searchQuery]);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 px-5 lg:px-32  bg-slate-100">
      {products.map((product) => (
        <Link to={`/details/${product.id}`} key={product.id}>
          <div className="border border-neutral-300 p-4 bg-white rounded shadow">
            <img
              src={product.images[0]}
              alt={product.productName}
              className="w-full h-48 object-cover mb-2"
            />

            <h2 className="font-bold text-xl mb-1">{product.price} ₹</h2>

            <h3 className="text-lg">{product.productName}</h3>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Products;
