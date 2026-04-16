import React from "react";
import { NavLink } from "react-router-dom";
import { FiHome, FiLayers, FiGrid, FiTrendingUp, FiFileText, FiCreditCard } from "react-icons/fi";

const Sidebar = () => {
  const menu = [
    { name: "Home", path: "/", icon: <FiHome /> },
    { name: "NAV Workflows", path: "/nav-workflows", icon: <FiLayers /> },
    { name: "Other Workflows", path: "/other-workflows", icon: <FiGrid /> },
    { name: "Capital Events", path: "/capital-events", icon: <FiTrendingUp /> },
    { name: "Reports", path: "/reports", icon: <FiFileText /> },
    { name: "Payments", path: "/payments", icon: <FiCreditCard /> },
  ];

  return (
    <div className="w-64 h-full bg-white border-r-gray-300 px-2  flex flex-col justify-between">
      <div className=" h-full bg-gray-200 rounded-sm py-2">
        <div className="space-y-2">
          {menu.map((item, idx) => (
            <NavLink
              key={idx}
              to={item.path}
              className={({ isActive }) =>
                 `flex items-center gap-3 px-3 py-2 rounded-sm text-sm transition ${
                  isActive
                    ? "bg-blue-100 text-blue-600 font-medium text-lg"
                    : "text-gray-600 hover:bg-white"
                }`
              }
            >
                <span className="text-lg">{item.icon}</span>
              {item.name}
            </NavLink>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-3 border-t-gray-400 pt-4 mb-5">
        <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center">
          SS
        </div>
        <div>
          <p className="text-sm font-medium">Shubham Somavamshi</p>
          <p className="text-xs text-gray-500">Account</p>
        </div>
      </div>

    </div>
  );
};

export default Sidebar;