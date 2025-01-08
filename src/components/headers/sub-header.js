import React from "react";
import Header from "./header";
import header_img from "../../assets/png/Header.png";
const SubHeader = ({ title, breadcrumb, breadcrumbLink, }) => {
    return (React.createElement("div", { className: "relative" },
        React.createElement(Header, null),
        React.createElement("div", { className: "w-full" },
            React.createElement("img", { src: header_img, alt: "Header Image", className: "w-full h-[400px] object-cover" }),
            React.createElement("div", { className: "absolute inset-0 flex flex-col items-center justify-center space-y-2" },
                React.createElement("h1", { className: "text-[#000000] text-[48px] font-medium font-poppins" }, title),
                React.createElement("span", { className: "text-[#000000] font-poppins text-[16px] font-semibold" },
                    breadcrumb,
                    " >",
                    " ",
                    React.createElement("span", { className: "text-[#000000] font-poppins text-[16px] font-light" }, breadcrumbLink))))));
};
export default SubHeader;
