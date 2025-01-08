import React from "react";
import { FaMedal, FaShieldAlt, FaShippingFast, FaHeadset, } from "react-icons/fa";
import { useTranslation } from "react-i18next";
const Feature = () => {
    const { t } = useTranslation();
    return (React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 font-poppins bg-secondary w-full min-h-[270px] px-4 sm:px-8 lg:px-[53px] py-12 lg:py-[100px] mt-8 lg:mt-[85px]" },
        React.createElement("div", { className: "flex flex-col sm:flex-row items-center sm:space-x-4 text-center sm:text-left" },
            React.createElement(FaMedal, { className: "text-3xl text-[#242424] h-[40px] lg:h-[60px] w-[40px] lg:w-[53px] mb-4 sm:mb-0" }),
            React.createElement("div", null,
                React.createElement("h1", { className: "text-[20px] lg:text-[25px] font-semibold text-[#242424] mb-2" }, t("feature.high_quality")),
                React.createElement("p", { className: "text-[16px] lg:text-[20px] font-medium text-[#898989]" }, t("feature.high_quality_desc")))),
        React.createElement("div", { className: "flex flex-col sm:flex-row items-center sm:space-x-4 text-center sm:text-left" },
            React.createElement(FaShieldAlt, { className: "text-3xl text-[#242424] h-[40px] lg:h-[60px] w-[40px] lg:w-[53px] mb-4 sm:mb-0" }),
            React.createElement("div", null,
                React.createElement("h1", { className: "text-[20px] lg:text-[25px] font-semibold text-[#242424] mb-2" }, t("feature.warranty_protection")),
                React.createElement("p", { className: "text-[16px] lg:text-[20px] font-medium text-[#898989]" }, t("feature.warranty_protection_desc")))),
        React.createElement("div", { className: "flex flex-col sm:flex-row items-center sm:space-x-4 text-center sm:text-left" },
            React.createElement(FaShippingFast, { className: "text-3xl text-[#242424] h-[40px] lg:h-[60px] w-[40px] lg:w-[53px] mb-4 sm:mb-0" }),
            React.createElement("div", null,
                React.createElement("h1", { className: "text-[20px] lg:text-[25px] font-semibold text-[#242424] mb-2" }, t("feature.free_shipping")),
                React.createElement("p", { className: "text-[16px] lg:text-[20px] font-medium text-[#898989]" }, t("feature.free_shipping_desc")))),
        React.createElement("div", { className: "flex flex-col sm:flex-row items-center sm:space-x-4 text-center sm:text-left" },
            React.createElement(FaHeadset, { className: "text-3xl text-[#242424] h-[40px] lg:h-[60px] w-[40px] lg:w-[53px] mb-4 sm:mb-0" }),
            React.createElement("div", null,
                React.createElement("h1", { className: "text-[20px] lg:text-[25px] font-semibold text-[#242424] mb-2" }, t("feature.support")),
                React.createElement("p", { className: "text-[16px] lg:text-[20px] font-medium text-[#898989]" }, t("feature.support_desc"))))));
};
export default Feature;
