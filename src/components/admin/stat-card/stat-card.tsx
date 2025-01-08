import React from "react";
import { FaHome, FaUser, FaBox, FaChartLine } from "react-icons/fa";

const StatCard = () => {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Stats Cards */}
        <div className="p-4 bg-white shadow rounded flex items-center">
          <FaUser className="text-blue-500 text-3xl mr-4" />
          <div>
            <h3 className="text-lg font-semibold">Users</h3>
            <p className="text-gray-600">1,234</p>
          </div>
        </div>
        <div className="p-4 bg-white shadow rounded flex items-center">
          <FaBox className="text-green-500 text-3xl mr-4" />
          <div>
            <h3 className="text-lg font-semibold">Products</h3>
            <p className="text-gray-600">567</p>
          </div>
        </div>
        <div className="p-4 bg-white shadow rounded flex items-center">
          <FaChartLine className="text-orange-500 text-3xl mr-4" />
          <div>
            <h3 className="text-lg font-semibold">Sales</h3>
            <p className="text-gray-600">$12,345</p>
          </div>
        </div>
        <div className="p-4 bg-white shadow rounded flex items-center">
          <FaHome className="text-purple-500 text-3xl mr-4" />
          <div>
            <h3 className="text-lg font-semibold">Visits</h3>
            <p className="text-gray-600">89,123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
