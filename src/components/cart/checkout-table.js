import React from "react";
import { useTranslation } from "react-i18next";
import CheckOutButton from "../elements/buttons/checkout";
import usePrice from "../../hooks/memo/usePrice";
import { useCart } from "../../hooks/custom/useCart";
const CheckOutTable = () => {
    const { t } = useTranslation();
    const { cartItems } = useCart();
    const { subtotal, totalPrice } = usePrice({ cartItems });
    return (React.createElement("div", { className: "bg-secondary w-full h-[390px] font-poppins p-[15px]" },
        React.createElement("h2", { className: "text-black font-semibold text-[32px] text-center" }, t("your_cart")),
        React.createElement("div", { className: "flex flex-col items-center mt-[61px]" },
            React.createElement("div", { className: "flex justify-center w-full gap-36" },
                React.createElement("span", { className: "text-[16px] font-semibold" }, "Subtotal"),
                React.createElement("span", { className: "text-[#9f9f9f] text-[16px] font-normal" },
                    "$",
                    subtotal.toFixed(2))),
            React.createElement("div", { className: "flex justify-center w-full gap-36 mt-[31px]" },
                React.createElement("span", { className: "text-[16px] font-semibold" }, t("total_price")),
                React.createElement("span", { className: "text-[#b88e2f] text-[20px] font-medium" },
                    "$",
                    totalPrice.toFixed(2)))),
        React.createElement("div", { className: "flex justify-center mt-10" },
            React.createElement(CheckOutButton, null))));
};
export default CheckOutTable;
