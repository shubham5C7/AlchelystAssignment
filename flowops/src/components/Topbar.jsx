import React from "react";
import { FiSearch, FiFilter } from "react-icons/fi";
import { useLocation } from "react-router-dom";
import { useSearch } from "../context/SearchContext";

export const Topbar = () => {
  const location = useLocation();
  const { search, setSearch } = useSearch();

  const titles = {
    "/nav-workflows": "NAV Workflows",
    "/other-workflows": "Other Workflows",
    "/capital-events": "Capital Events",
    "/reports": "Reports",
    "/payments": "Payments",
  };

  const title = titles[location.pathname] || "Home";

  return (
    <div className="bg-gray-200 px-6 py-2 flex items-center justify-between rounded-lg">
      
      <h2 className="text-lg font-bold text-black">{title}</h2>

      <div className="flex items-center gap-3">

        {/* SEARCH */}
        <div className="flex items-center bg-white px-2 py-1 rounded-md">
          <FiSearch className="text-gray-500 text-sm" />
          
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="outline-none ml-2 text-sm w-64"
          />
        </div>

        <button className="p-2 bg-gray-100 rounded-md hover:bg-blue-500 hover:text-white">
          <FiFilter />
        </button>

      </div>
    </div>
  );
};