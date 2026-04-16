import React, { useState, useEffect } from "react";
import appData from "../data/appData.json";
import PageHeader from "../components/PageHeader";

import { FiFileText, FiX } from "react-icons/fi";
import { useSearch } from "../context/SearchContext";
const statusStyle = (status) => {
  switch (status) {
    case "delivered":
      return "bg-green-100 text-green-700";
    case "review":
      return "bg-orange-100 text-orange-700";
    case "pending":
      return "bg-gray-100 text-gray-600";
    default:
      return "bg-blue-100 text-blue-700";
  }
};

const Reports = () => {
  const [selectedRow, setSelectedRow] = useState(null);
  const { search } = useSearch();

  const filteredReports = (appData.reports || []).filter((r) =>
  `${r.entity} ${r.name} ${r.group} ${r.created} ${r.status}`
    .toLowerCase()
    .includes(search.toLowerCase())
);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setSelectedRow(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <>
      <PageHeader title="Reports" />

      {/* TABLE */}
      <div className="bg-white rounded-lg shadow overflow-auto">
        <table className="w-full text-sm">

          <thead>
            <tr className="border-b text-xs text-gray-400 uppercase">
              <th className="text-left px-4 py-3">Entity</th>
              <th className="text-left px-4 py-3">Report</th>
              <th className="text-left px-4 py-3">Group</th>
              <th className="text-left px-4 py-3">Created</th>
              <th className="text-left px-4 py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredReports.map((r, i) => (
              <tr
                key={i}
                onClick={() => setSelectedRow(r)}
                className="border-b hover:bg-gray-50 cursor-pointer"
              >
                <td className="px-4 py-3 font-semibold text-gray-800">
                  {r.entity}
                </td>

                <td className="px-4 py-3 text-gray-600">{r.name}</td>

                <td className="px-4 py-3 text-gray-600">{r.group}</td>

                <td className="px-4 py-3 text-gray-600">{r.created}</td>

                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-1 rounded ${statusStyle(r.status)}`}>
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
      {selectedRow && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setSelectedRow(null)}
        >
          <div
            className="bg-white rounded-2xl w-[420px] overflow-hidden shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            {/* HEADER */}
            <div className="flex items-center justify-between px-5 py-4 border-b">

              <div className="flex items-center gap-2">
                <FiFileText className="text-blue-500" />
                <h2 className="font-semibold text-gray-900">
                  Report Details
                </h2>
              </div>

              <button
                onClick={() => setSelectedRow(null)}
                className="text-gray-500 hover:text-black"
              >
                <FiX />
              </button>

            </div>
            <div className="p-5 space-y-3 text-sm">

              <div className="grid grid-cols-2 gap-3">

                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-400">Entity</p>
                  <p className="font-medium">{selectedRow.entity}</p>
                </div>

                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-400">Report</p>
                  <p className="font-medium">{selectedRow.name}</p>
                </div>

                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-400">Group</p>
                  <p className="font-medium">{selectedRow.group}</p>
                </div>

                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-400">Created</p>
                  <p className="font-medium">{selectedRow.created}</p>
                </div>

              </div>

              <div>
                <p className="text-xs text-gray-400 mb-1">Status</p>
                <span className={`inline-block px-2 py-1 rounded text-xs ${statusStyle(selectedRow.status)}`}>
                  {selectedRow.status}
                </span>
              </div>

            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default Reports;