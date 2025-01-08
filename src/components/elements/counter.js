import React from "react";
import { useCounter } from "../../hooks/memo/useCounter";
import { useCart } from "../../hooks/custom/useCart";
const Counter = () => {
    const { handleDecrement, handleIncrement } = useCounter();
    const { cartItems } = useCart();
    return (React.createElement(React.Fragment, null, cartItems.map((item) => (React.createElement("div", { className: "grid grid-cols-4 bg-transparent items-center p-4" },
        React.createElement("div", { className: "flex items-center justify-center space-x-2" },
            React.createElement("button", { onClick: () => handleDecrement(item), className: "text-gray-600 font-semibold px-3 py-1 border rounded", disabled: Number(item.quantity) <= 1 }, "-"),
            React.createElement("span", { className: "text-lg font-medium w-8 text-center" }, Number(item.quantity) || 1),
            React.createElement("button", { onClick: () => handleIncrement(item), className: "text-gray-600 font-semibold px-3 py-1 border rounded" }, "+")))))));
};
export default Counter;
