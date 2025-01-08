import { t } from "i18next";
import React from "react";
import OptionPay from "./option";
import { useCart } from "../../hooks/custom/useCart";
import usePrice from "../../hooks/memo/usePrice";
const PlaceOrder = () => {
    const { cartItems } = useCart();
    const { subtotal, totalPrice } = usePrice({ cartItems });
    return (React.createElement("div", { className: "px-[38px] py-[87px]" },
        React.createElement("div", { className: "flex flex-col font-poppins" },
            React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8" },
                React.createElement("div", null,
                    React.createElement("h3", { className: "text-[24px] font-medium" }, t("product")),
                    React.createElement("div", { className: "flex flex-col" }, cartItems.map((item, index) => (React.createElement("div", { key: index, className: "flex justify-between items-center mt-4" },
                        React.createElement("span", { className: "text-[16px] font-normal text-[#9f9f9f]" },
                            item.title,
                            " x ",
                            item.quantity),
                        React.createElement("span", { className: "text-[16px] font-normal text-[#9f9f9f]" },
                            "$",
                            item.price * item.quantity)))))),
                React.createElement("div", { className: "text-right" },
                    React.createElement("h3", { className: "text-[24px] font-medium" }, t("subtotal")),
                    React.createElement("div", { className: "flex flex-col" },
                        React.createElement("span", { className: "text-[16px] font-light mt-4" },
                            "$",
                            subtotal.toFixed(2)),
                        React.createElement("div", { className: "mt-6" },
                            React.createElement("span", { className: "text-[24px] font-medium" }, t("total_price"))),
                        React.createElement("span", { className: "text-[24px] font-bold text-[#b88e2f] " },
                            "$",
                            totalPrice.toFixed(2)))))),
        React.createElement("hr", { className: "my-7" }),
        React.createElement(OptionPay, null)));
};
export default PlaceOrder;
