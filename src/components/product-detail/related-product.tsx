import React from "react";
import { useFetchProducts } from "../../hooks/effect/product";
import CardProduct from "../elements/card";
import ShowMoreButton from "../elements/buttons/show";
import { Link } from "react-router-dom";

const RelatedProduct = () => {
  const { products, loading, error } = useFetchProducts();

  if (loading)
    return <div className="text-center">Loading featured products...</div>;
  if (error) return <div className="text-center text-red-600">{error}</div>;
  return (
    <div>
      <hr />
      <div className="font-poppins text-[36px] font-medium text-black mt-[55px] text-center">
        Related Products
      </div>
      <div className="flex justify-center">
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {products.slice(0, 4).map((product) => (
            <CardProduct key={product.id} product={product} />
          ))}
        </div>
      </div>

      <Link to="/product" className="flex justify-center mt-11 mb-20">
        <ShowMoreButton />
      </Link>
    </div>
  );
};

export default RelatedProduct;
