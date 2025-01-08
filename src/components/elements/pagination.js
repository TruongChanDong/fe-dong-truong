import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
import React from "react";
export default function Pagination({ currentPage, totalPages, onPageChange, }) {
    const handlePrev = () => {
        if (currentPage > 1)
            onPageChange(currentPage - 1);
    };
    const handleNext = () => {
        if (currentPage < totalPages)
            onPageChange(currentPage + 1);
    };
    const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);
    return (React.createElement("div", { className: "flex justify-center items-center  px-4 py-3 sm:px-6" },
        React.createElement("div", { className: "flex items-center justify-center" },
            React.createElement("nav", { "aria-label": "Pagination", className: "isolate inline-flex -space-x-px rounded-md shadow-sm" },
                React.createElement("a", { href: "#", onClick: handlePrev, className: "relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0" },
                    React.createElement("span", { className: "sr-only" }, "Previous"),
                    React.createElement(ChevronLeftIcon, { "aria-hidden": "true", className: "h-5 w-5" })),
                pageNumbers.map((page) => (React.createElement("a", { key: page, href: "#", onClick: () => onPageChange(page), "aria-current": page === currentPage ? "page" : undefined, className: `relative inline-flex items-center px-4 py-2 text-sm font-semibold ${page === currentPage
                        ? "bg-primary text-white focus:z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        : "text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:outline-offset-0"}` }, page))),
                React.createElement("a", { href: "#", onClick: handleNext, className: "relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0" },
                    React.createElement("span", { className: "sr-only" }, "Next"),
                    React.createElement(ChevronRightIcon, { "aria-hidden": "true", className: "h-5 w-5" }))))));
}
