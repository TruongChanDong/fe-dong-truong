import React from "react";
import CartTable from "./cart/cart-table";
import CheckOutTable from "./cart/checkout-table";

const ProductCart = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[65%_35%] px-4 sm:px-6 lg:px-[100px] py-[40px] sm:py-[72px]">
      <div className="w-full">
        <CartTable />
      </div>
      <div className="w-full">
        <CheckOutTable />
      </div>
    </div>
  );
};

export default ProductCart;
