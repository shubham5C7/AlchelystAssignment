import React from "react";
import { FiDownload, FiPlus } from "react-icons/fi";

const PageHeader = ({ title }) => {
  return (
    <div className="flex items-center justify-between mb-4">
      
      <h2 className="text-lg font-bold">{title}</h2>

      <div className="flex gap-3">
        <button className="flex items-center gap-1 px-3 py-1.5 bg-white border rounded-md text-sm hover:bg-gray-100">
          <FiDownload />
          Export
        </button>

        <button className="flex items-center gap-1 px-3 py-1.5 bg-blue-500 text-white rounded-md text-sm hover:bg-blue-600">
          <FiPlus />
          New Workflow
        </button>
      </div>

    </div>
  );
};

export default PageHeader;