import React from "react";
import { useAuth } from "../../../hooks/useAuth";

const AdminHeader = () => {
  const { user } = useAuth();
  return (
    <header className="bg-white shadow p-4 flex justify-end">
      <div className="flex items-center gap-4">
        <span>Welcome, Admin</span>
        <img
          src={user?.image}
          alt="Admin Avatar"
          className="w-10 h-10 rounded-full"
        />
      </div>
    </header>
  );
};

export default AdminHeader;
