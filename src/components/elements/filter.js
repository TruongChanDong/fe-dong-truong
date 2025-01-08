import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";
import React from "react";
import { useTranslation } from "react-i18next";
const Filter = () => {
    const { t } = useTranslation();
    const start = 1;
    const end = 16;
    const total = 32;
    return (React.createElement("div", { className: "bg-secondary w-full h-[100px] py-6 px-24 font-poppins" },
        React.createElement("div", { className: "flex justify-between items-center h-full" },
            React.createElement("div", { className: "flex items-center gap-4" },
                React.createElement(AdjustmentsHorizontalIcon, { className: "w-6 h-6 text-[#000000]" }),
                React.createElement("span", { className: "text-[20px] font-normal text-[#000000]" }, t("filter.filter")),
                React.createElement("div", { className: "h-[20px] border-l border-gray-400 mx-4" }),
                React.createElement("div", null,
                    React.createElement("span", { className: "text-[16px] font-normal text-[#000000]" }, t("filter.showing_results", { start, end, total })))),
            React.createElement("div", { className: "flex items-center gap-8" },
                React.createElement("div", { className: "flex items-center gap-2" },
                    React.createElement("span", { className: "text-[20px] font-normal text-[#000000]" }, t("filter.show")),
                    React.createElement("div", { className: "bg-white px-[15px] py-[8px] rounded-lg" },
                        React.createElement("label", { className: "text-[20px] text-[#9f9f9f] font-normal" }, "16"))),
                React.createElement("div", { className: "flex items-center gap-2" },
                    React.createElement("span", { className: "text-[20px] font-normal text-[#000000]" }, t("filter.sort_by")),
                    React.createElement("div", { className: "bg-white px-[15px] py-[8px] rounded-lg " },
                        React.createElement("label", { className: "text-[20px] text-[#9f9f9f] font-normal" }, t("filter.default"))))))));
};
export default Filter;
