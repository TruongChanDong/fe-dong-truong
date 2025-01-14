import React from "react";
import {
  FaHome,
  FaUser,
  FaBox,
  FaChartLine,
  FaSignOutAlt,
} from "react-icons/fa";
import MeubelHouse from "../../../assets/png/MeubelHouse_Logo.png";
import { NavLink } from "react-router-dom";

const SideBar = () => {
  return (
    <div className="w-auto bg-gradient-to-b from-blue-700 to-indigo-800 text-white h-full flex flex-col">
      {/* Logo and Admin Panel Title */}
      <div className="flex p-6 items-center justify-between bg-gradient-to-r from-indigo-600 to-blue-600">
        <img src={MeubelHouse} alt="MeubelHouse_Logo" className="h-10" />
        <h1 className="text-xl font-semibold whitespace-nowrap text-white">
          Admin Panel
        </h1>
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col flex-grow p-4 font-medium">
        <NavLink
          to="/"
          className="flex items-center gap-4 py-3 px-6 mb-2 hover:bg-gradient-to-r hover:from-teal-400 hover:to-cyan-500 rounded-lg transition-all whitespace-nowrap"
        >
          <FaHome className="text-lg" />
          <span>Home</span>
        </NavLink>
        <NavLink
          to="users"
          className="flex items-center gap-4 py-3 px-6 mb-2 hover:bg-gradient-to-r hover:from-teal-400 hover:to-cyan-500 rounded-lg transition-all whitespace-nowrap"
        >
          <FaUser className="text-lg" />
          <span>User Management</span>
        </NavLink>
        <NavLink
          to="products"
          className="flex items-center gap-4 py-3 px-6 mb-2 hover:bg-gradient-to-r hover:from-teal-400 hover:to-cyan-500 rounded-lg transition-all whitespace-nowrap"
        >
          <FaBox className="text-lg" />
          <span>Products</span>
        </NavLink>
        <NavLink
          to="analytics"
          className="flex items-center gap-4 py-3 px-6 mb-2 hover:bg-gradient-to-r hover:from-teal-400 hover:to-cyan-500 rounded-lg transition-all whitespace-nowrap"
        >
          <FaChartLine className="text-lg" />
          <span>Analytics</span>
        </NavLink>
      </nav>

      {/* Logout Section */}
      <div className="p-4 border-t border-gray-700 bg-gradient-to-r from-indigo-600 to-blue-600">
        <a
          href="#"
          className="flex items-center gap-4 py-3 px-6 mb-2 hover:bg-gradient-to-r hover:from-teal-400 hover:to-cyan-500 rounded-lg transition-all whitespace-nowrap"
        >
          <FaSignOutAlt className="text-lg" />
          <span>Logout</span>
        </a>
      </div>
    </div>
  );
};

export default SideBar;
