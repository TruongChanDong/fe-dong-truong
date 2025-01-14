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
      <div
        className={`flex items-center cursor-pointer p-4 rounded-lg transition-all duration-300 
          ${
            selectedOption === "bank"
              ? "bg-primary text-white"
              : "bg-white text-gray-700 shadow-md"
          }`}
        onClick={() => setSelectedOption("bank")}
      >
        <div
          className={`w-[30px] h-[30px] border-2 rounded-full flex items-center justify-center transition-all duration-200 
            ${
              selectedOption === "bank"
                ? "border-white bg-white"
                : "border-gray-400 bg-transparent"
            }`}
        >
          {selectedOption === "bank" && (
            <div className="w-3 h-3 rounded-full bg-primary"></div>
          )}
        </div>
        <div className="ml-4 flex-1">
          <span
            className={`text-[16px] font-semibold ${
              selectedOption === "bank" ? "text-white" : "text-gray-700"
            }`}
          >
            {t("direct_bank_transfer")}
          </span>
          <p className="text-[14px] mt-1 font-light">{t("payment_desc")}</p>
        </div>
      </div>

      <div
        className={`flex items-center cursor-pointer p-4 rounded-lg mt-4 transition-all duration-300 
          ${
            selectedOption === "cash"
              ? "bg-primary text-white"
              : "bg-white text-gray-700 shadow-md"
          }`}
        onClick={() => setSelectedOption("cash")}
      >
        <div
          className={`w-[30px] h-[30px] border-2 rounded-full flex items-center justify-center transition-all duration-200 
            ${
              selectedOption === "cash"
                ? "border-white bg-white"
                : "border-gray-400 bg-transparent"
            }`}
        >
          {selectedOption === "cash" && (
            <div className="w-3 h-3 rounded-full bg-primary"></div>
          )}
        </div>
        <div className="ml-4 flex-1">
          <span
            className={`text-[16px] font-semibold ${
              selectedOption === "cash" ? "text-white" : "text-gray-700"
            }`}
          >
            {t("cash_on_delivery")}
          </span>
        </div>
      </div>

      {/* Privacy Policy */}
      <p className="text-[14px] mt-6 font-light text-gray-700">
        {t("policy_desc")}
        <a href="#" className="font-semibold text-primary">
          {" "}
          {t("privacy_policy")}
        </a>
      </p>

      {/* Place Order Button */}
      <div className="text-center mt-8">
        <Button
          type="submit"
          onClick={handleOrder}
          className="w-auto h-auto pt-[12px] pb-[12px] pl-[55px] pr-[50px] 
          rounded-xl bg-transparent border border-black text-[20px] font-normal ml-5 hover:bg-primary hover:text-white transition-colors"
        >
          {t("proceed_to_checkout")}
        </Button>
      </div>
    </div>
  );
};

export default OptionPay;
