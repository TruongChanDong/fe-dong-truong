import React from "react";
import Information from "./information";
import PlaceOrder from "./place-order";
const Checkout = () => {
    return (React.createElement(React.Fragment, null,
        React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 font-poppins px-[20px] sm:px-[40px] py-[20px] sm:py-[63px]" },
            React.createElement("div", { className: "text-[14px] sm:text-[16px] font-semibold text-black px-[20px] sm:px-[75px] py-[20px] sm:py-[35px]" },
                React.createElement(Information, null)),
            React.createElement("div", { className: "text-[14px] sm:text-[16px] font-semibold px-[20px] sm:px-[75px] py-[20px] sm:py-[35px]" },
                React.createElement(PlaceOrder, null)))));
};
export default Checkout;
