import React from "react";
import SideBar from "../sidebar/sidebar";
import AdminHeader from "../header/header";
import StatCard from "../stat-card/stat-card";
import { Outlet } from "react-router-dom";

const MainContent = () => {
  return (
    <div className="h-screen flex bg-gray-100">
      <SideBar />
      <div className="flex-grow flex flex-col">
        <AdminHeader />
        <main className="flex-grow p-6 bg-gray-100">
          <StatCard />
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainContent;
