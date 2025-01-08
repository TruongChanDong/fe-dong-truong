import { t } from "i18next";
import React from "react";
import { removeFromCart } from "../../redux/slice/cartSlice";
import { useAuth } from "../../hooks/custom/useAuth";
import { FaTrash } from "react-icons/fa";
import { useCart } from "../../hooks/custom/useCart";
import { useCounter } from "../../hooks/memo/useCounter";
const CartTable = () => {
    const { dispatch } = useAuth();
    const { cartItems } = useCart();
    const { handleIncrement, handleDecrement } = useCounter();
    const handleRemove = (id) => {
        dispatch(removeFromCart(id));
    };
    return (React.createElement("div", null,
        React.createElement("div", { className: "w-full grid gap-4 px-[100px] pt-0 pb-[72px]" },
            React.createElement("div", { className: "grid grid-cols-4 bg-secondary text-black font-poppins text-[16px] font-semibold text-center py-3 rounded-lg" },
                React.createElement("span", null, t("product")),
                React.createElement("span", null, t("price")),
                React.createElement("span", null, t("quantity")),
                React.createElement("span", null, t("total_price"))),
            cartItems.map((item) => (React.createElement("div", { key: item.id, className: "grid grid-cols-4 bg-transparent items-center p-4 " },
                React.createElement("div", { className: "flex items-center space-x-4 overflow-hidden" },
                    React.createElement("img", { src: item.image, alt: item.title, className: "w-16 h-16 rounded-lg object-cover" }),
                    React.createElement("h3", { className: "text-[16px] font-bold text-gray-900 truncate text-wrap", title: item.title }, item.title)),
                React.createElement("div", { className: "text-center text-[14px] text-gray-800 font-semibold" },
                    "$",
                    Number(item.price).toFixed(2)),
                React.createElement("div", { className: "flex items-center justify-center space-x-2" },
                    React.createElement("button", { onClick: () => handleDecrement(item), className: "text-gray-600 font-semibold px-3 py-1 border rounded sm:p-2", disabled: Number(item.quantity) <= 1 }, "-"),
                    React.createElement("span", { className: "text-lg font-medium w-8 text-center" }, Number(item.quantity) || 1),
                    React.createElement("button", { onClick: () => handleIncrement(item), className: "text-gray-600 font-semibold px-3 py-1 border rounded sm:p-2" }, "+")),
                React.createElement("div", { className: "flex justify-center" },
                    React.createElement("div", { className: "text-center text-[14px] text-gray-800 font-semibold" },
                        "$",
                        (Number(item.price) * Number(item.quantity)).toFixed(2)),
                    React.createElement("button", { onClick: () => handleRemove(item.id), className: "ml-5" },
                        React.createElement(FaTrash, null)))))))));
};
export default CartTable;
