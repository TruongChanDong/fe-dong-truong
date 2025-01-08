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
    <>
      <div className="w-auto bg-secondary flex-col font-poppins">
        <div className="flex p-6 text-center justify-between">
          <img src={MeubelHouse} alt="MeubelHouse_Logo" />
          <h1 className="text-2xl text-black font-semibold">Admin Panel</h1>
        </div>

        <nav className="flex flex-col flex-grow p-4 font-semibold gap-6">
          <NavLink
            to={""}
            className="flex items-center gap-2 py-2 px-4 hover:bg-gray-300 rounded"
          >
            <FaHome className="text-lg" />
            <span>Home</span>
          </NavLink>
          <NavLink
            to={"users"}
            className="flex items-center gap-2 py-2 px-4 hover:bg-gray-300 rounded"
          >
            <FaUser className="text-lg" />
            <span>User Management</span>
          </NavLink>
          <NavLink
            to={"products"}
            className="flex items-center gap-2 py-2 px-4 hover:bg-gray-300 rounded"
          >
            <FaBox className="text-lg" />
            <span>Products</span>
          </NavLink>
          <NavLink
            to={"analystics"}
            className="flex items-center gap-2 py-2 px-4 hover:bg-gray-300 rounded"
          >
            <FaChartLine className="text-lg" />
            <span>Analytics</span>
          </NavLink>
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-300">
          <a
            href="#"
            className="flex items-center gap-2 py-2 px-4 hover:bg-gray-300 rounded"
          >
            <FaSignOutAlt className="text-lg" />
            <span>Logout</span>
          </a>
        </div>
      </div>
    </>
  );
};

export default SideBar;
