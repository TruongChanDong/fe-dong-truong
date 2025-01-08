import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import PlaceOrderButton from "../elements/buttons/place-order";
const OptionPay = () => {
    const { t } = useTranslation();
    const [selectedOption, setSelectedOption] = useState("bank");
    return (React.createElement("div", { className: "font-poppins" },
        React.createElement("div", { className: `flex cursor-pointer p-4 rounded-lg ${selectedOption === "bank" ? "bg-gray-100" : "bg-white"}`, onClick: () => setSelectedOption("bank") },
            React.createElement("div", { className: "flex" },
                React.createElement("div", { className: `w-[60px] h-6 mt-1 mr-4 border-2 rounded-full flex items-center justify-center transition-all duration-200 ${selectedOption === "bank"
                        ? "border-primary bg-primary"
                        : "border-gray-400 bg-white"}` }, selectedOption === "bank" && (React.createElement("div", { className: "w-3 h-3 rounded-full bg-white" }))),
                React.createElement("div", null,
                    React.createElement("span", { className: `text-[16px] ${selectedOption === "bank"
                            ? "text-black font-semibold"
                            : "text-gray-400 font-normal"}` }, t("direct_bank_transfer")),
                    React.createElement("p", { className: "text-[16px] mt-[12px] font-light" }, t("payment_desc"))))),
        React.createElement("div", { className: `flex items-start cursor-pointer p-4 rounded-lg mt-4 ${selectedOption === "cash" ? "bg-gray-100" : "bg-white"}`, onClick: () => setSelectedOption("cash") },
            React.createElement("div", { className: `w-6 h-6 mt-1 mr-4 border-2 rounded-full flex items-center justify-center transition-all duration-200 ${selectedOption === "cash"
                    ? "border-primary bg-primary"
                    : "border-gray-400 bg-white"}` }, selectedOption === "cash" && (React.createElement("div", { className: "w-3 h-3 rounded-full bg-white" }))),
            React.createElement("div", null,
                React.createElement("span", { className: `text-[16px] ${selectedOption === "cash"
                        ? "text-black font-semibold"
                        : "text-gray-400 font-normal"}` }, t("cash_on_delivery")))),
        React.createElement("p", { className: "text-[16px] mt-[22px] font-light" },
            t("policy_desc"),
            React.createElement("a", { className: "font-semibold" },
                " ",
                t("privacy_policy"))),
        React.createElement("div", { className: "text-center mt-6" },
            React.createElement(PlaceOrderButton, null))));
};
export default OptionPay;
