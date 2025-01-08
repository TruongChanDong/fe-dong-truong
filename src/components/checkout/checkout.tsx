import React from "react";
import Information from "./information";
import PlaceOrder from "./place-order";

const Checkout = () => {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 font-poppins px-[20px] sm:px-[40px] py-[20px] sm:py-[63px]">
        <div className="text-[14px] sm:text-[16px] font-semibold text-black px-[20px] sm:px-[75px] py-[20px] sm:py-[35px]">
          <Information />
        </div>
        <div className="text-[14px] sm:text-[16px] font-semibold px-[20px] sm:px-[75px] py-[20px] sm:py-[35px]">
          <PlaceOrder />
        </div>
      </div>
    </>
  );
};

export default Checkout;
