import React from "react";
import { useTranslation } from "react-i18next";
import CheckOutButton from "../elements/buttons/checkout";
import usePrice from "../../hooks/memo/usePrice";
import { useCart } from "../../hooks/custom/useCart";

const CheckOutTable = () => {
  const { t } = useTranslation();
  const { cartItems } = useCart();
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
        <CheckOutButton />
      </div>
    </div>
  );
};

export default CheckOutTable;
