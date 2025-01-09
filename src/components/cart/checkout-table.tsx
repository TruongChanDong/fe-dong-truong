import React from "react";
import { useTranslation } from "react-i18next";
import usePrice from "../../hooks/memo/usePrice";
import { useCart } from "../../hooks/useCart";
import Button from "../elements/buttons/button";

const CheckOutTable = () => {
  const { t } = useTranslation();
  const { cartItems, handleCheckout } = useCart();
  const { subtotal, totalPrice } = usePrice({ cartItems });

  return (
    <div className="bg-secondary w-full h-[390px] font-poppins p-[15px]">
      <h2 className="text-black font-semibold text-[32px] text-center">
        {t("your_cart")}
      </h2>
      <div className="flex flex-col items-center mt-[61px]">
        <div className="flex justify-center w-full gap-36">
          <span className="text-[16px] font-semibold">Subtotal</span>
          <span className="text-[#9f9f9f] text-[16px] font-normal">
            ${subtotal.toFixed(2)}
          </span>
        </div>
        <div className="flex justify-center w-full gap-36 mt-[31px]">
          <span className="text-[16px] font-semibold">{t("total_price")}</span>
          <span className="text-[#b88e2f] text-[20px] font-medium">
            ${totalPrice.toFixed(2)}
          </span>
        </div>
      </div>
      <div className="flex justify-center mt-10">
        <Button
          onClick={handleCheckout}
          className="w-auto h-auto pt-[12px] pb-[12px] pl-[55px] pr-[50px] 
          rounded-xl bg-transparent border border-black text-[20px] font-normal ml-5"
        >
          {"proceed_to_checkout"}
        </Button>
      </div>
    </div>
  );
};

export default CheckOutTable;
