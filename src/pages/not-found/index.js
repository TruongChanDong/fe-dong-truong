import React from "react";
const NotFound = () => {
    return (React.createElement("div", { className: "flex justify-center items-center h-screen bg-gray-100" },
        React.createElement("div", { className: "text-center bg-white p-8 rounded-lg shadow-lg" },
            React.createElement("h1", { className: "text-4xl font-extrabold text-red-600 mb-4" }, "404 - Page Not Found"),
            React.createElement("p", { className: "text-lg text-gray-600" }, "Oops! The page you are looking for does not exist."),
            React.createElement("a", { href: "/", className: "mt-6 inline-block px-6 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-md transition duration-300" }, "Go to Home"))));
};
export default NotFound;
