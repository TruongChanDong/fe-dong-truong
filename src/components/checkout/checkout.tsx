import React from "react";
import Information from "../infomation/information";
import { useCart } from "../../hooks/useCart";
import usePrice from "../../hooks/usePrice";
import { useTranslation } from "react-i18next";
import OptionPay from "../option/option";

const Checkout = () => {
  const { cartItems, finalTotalPrice, shouldShowVAT } = useCart();
  const { subtotal } = usePrice({ cartItems });
  const { t } = useTranslation();

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 font-poppins px-[20px] sm:px-[40px] py-[20px] sm:py-[63px]">
        <div className="text-[14px] sm:text-[16px] font-semibold text-black px-[20px] sm:px-[75px] py-[20px] sm:py-[35px]">
          <Information />
        </div>
        <div className="text-[14px] sm:text-[16px] font-semibold px-[20px] sm:px-[75px] py-[20px] sm:py-[35px]">
          <div className="px-[38px] py-[87px]">
            <div className="flex flex-col font-poppins">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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

                <div className="text-right">
                  <h3 className="text-[24px] font-medium">{t("subtotal")}</h3>
                  {shouldShowVAT && (
                    <span className="text-[16px] font-normal text-[#9f9f9f]">
                      VAT +10$
                    </span>
                  )}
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
                      ${finalTotalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <hr className="my-7" />
            <OptionPay />
          </div>
        </div>
      </div>
    </>
  );
};

export default Checkout;
