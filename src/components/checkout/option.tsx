import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Button from "../elements/buttons/button";
import { useCart } from "../../hooks/useCart";

const OptionPay = () => {
  const { t } = useTranslation();
  const [selectedOption, setSelectedOption] = useState("bank");
  const { handleOrder } = useCart();

  return (
    <div className="font-poppins">
      {/* Direct Bank Transfer */}
      {/* Group 1: Direct Bank Transfer */}
      <div
        className={`flex cursor-pointer p-4 rounded-lg ${
          selectedOption === "bank" ? "bg-gray-100" : "bg-white"
        }`}
        onClick={() => setSelectedOption("bank")}
      >
        <div className="flex">
          <div
            className={`w-[60px] h-6 mt-1 mr-4 border-2 rounded-full flex items-center justify-center transition-all duration-200 ${
              selectedOption === "bank"
                ? "border-primary bg-primary"
                : "border-gray-400 bg-white"
            }`}
          >
            {selectedOption === "bank" && (
              <div className="w-3 h-3 rounded-full bg-white"></div>
            )}
          </div>
          <div>
            <span
              className={`text-[16px] ${
                selectedOption === "bank"
                  ? "text-black font-semibold"
                  : "text-gray-400 font-normal"
              }`}
            >
              {t("direct_bank_transfer")}
            </span>
            <p className="text-[16px] mt-[12px] font-light">
              {t("payment_desc")}
            </p>
          </div>
        </div>
      </div>

      {/* Group 2: Cash on Delivery */}
      <div
        className={`flex items-start cursor-pointer p-4 rounded-lg mt-4 ${
          selectedOption === "cash" ? "bg-gray-100" : "bg-white"
        }`}
        onClick={() => setSelectedOption("cash")}
      >
        <div
          className={`w-6 h-6 mt-1 mr-4 border-2 rounded-full flex items-center justify-center transition-all duration-200 ${
            selectedOption === "cash"
              ? "border-primary bg-primary"
              : "border-gray-400 bg-white"
          }`}
        >
          {selectedOption === "cash" && (
            <div className="w-3 h-3 rounded-full bg-white"></div>
          )}
        </div>
        <div>
          <span
            className={`text-[16px] ${
              selectedOption === "cash"
                ? "text-black font-semibold"
                : "text-gray-400 font-normal"
            }`}
          >
            {t("cash_on_delivery")}
          </span>
        </div>
      </div>

      {/* Privacy Policy */}
      <p className="text-[16px] mt-[22px] font-light">
        {t("policy_desc")}
        <a className="font-semibold"> {t("privacy_policy")}</a>
      </p>

      {/* Place Order Button */}
      <div className="text-center mt-6">
        <Button
          onClick={handleOrder}
          className="w-auto h-auto pt-[12px] pb-[12px] pl-[55px] pr-[50px] 
          rounded-xl bg-transparent border border-black text-[20px] font-normal ml-5"
        >
          {"proceed_to_checkout"}
        </Button>
      </div>
    </div>
  );
};

export default OptionPay;
