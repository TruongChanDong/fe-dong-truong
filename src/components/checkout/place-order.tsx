import { t } from "i18next";
import React from "react";
import OptionPay from "./option";
import { useCart } from "../../hooks/custom/useCart";
import usePrice from "../../hooks/memo/usePrice";

const PlaceOrder = () => {
  const { cartItems } = useCart();
  const { subtotal, totalPrice } = usePrice({ cartItems });

  return (
    <div className="px-[38px] py-[87px]">
      <div className="flex flex-col font-poppins">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left side - Products */}
          <div>
            <h3 className="text-[24px] font-medium">{t("product")}</h3>
            <div className="flex flex-col">
              {cartItems.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center mt-4"
                >
                  <span className="text-[16px] font-normal text-[#9f9f9f]">
                    {item.title} x {item.quantity}
                  </span>
                  <span className="text-[16px] font-normal text-[#9f9f9f]">
                    ${item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Prices */}
          <div className="text-right">
            <h3 className="text-[24px] font-medium">{t("subtotal")}</h3>
            <div className="flex flex-col">
              <span className="text-[16px] font-light mt-4">
                ${subtotal.toFixed(2)}
              </span>
              <div className="mt-6">
                <span className="text-[24px] font-medium">
                  {t("total_price")}
                </span>
              </div>
              <span className="text-[24px] font-bold text-[#b88e2f] ">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <hr className="my-7" />
      <OptionPay />
    </div>
  );
};

export default PlaceOrder;
