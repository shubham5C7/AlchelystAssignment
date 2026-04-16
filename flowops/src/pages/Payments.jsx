import React, { useState, useEffect } from "react";
import appData from "../data/appData.json";
import PageHeader from "../components/PageHeader";

import { FiFileText, FiX } from "react-icons/fi";
import { useSearch } from "../context/SearchContext";

/* Status styles */
const statusStyle = (status) => {
  switch (status) {
    case "processed":
      return "bg-green-100 text-green-700";
    case "pending":
      return "bg-orange-100 text-orange-700";
    case "client":
      return "bg-blue-100 text-blue-700";
    default:
      return "bg-gray-100 text-gray-600";
  }
};

const Payments = () => {
     const { search } = useSearch();
  const [selectedRow, setSelectedRow] = useState(null);

    const filteredPayments = appData.payments.filter((p) =>
    `${p.id} ${p.type} ${p.date} ${p.amount} ${p.status}`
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
      <PageHeader title="Payments" />

      <div className="bg-white rounded-lg shadow overflow-auto">
        <table className="w-full text-sm">

          <thead>
            <tr className="border-b text-xs text-gray-400 uppercase">
              <th className="text-left px-4 py-3">ID</th>
              <th className="text-left px-4 py-3">Type</th>
              <th className="text-left px-4 py-3">Date</th>
              <th className="text-left px-4 py-3">Amount</th>
              <th className="text-left px-4 py-3">Status</th>
            </tr>
          </thead>

                <tbody>
        {filteredPayments.map((p) => (
            <tr
            key={p.id}
            onClick={() => setSelectedRow(p)}
            className="border-b hover:bg-gray-50 cursor-pointer"
            >
            <td className="px-4 py-3 text-gray-600">{p.id}</td>

            <td className="px-4 py-3 font-semibold text-gray-800">
                {p.type}
            </td>

            <td className="px-4 py-3 text-gray-600">{p.date}</td>

            <td className="px-4 py-3 text-gray-600">
                ₹ {p.amount.toLocaleString()}
            </td>

            <td className="px-4 py-3">
                <span className={`text-xs px-2 py-1 rounded ${statusStyle(p.status)}`}>
                {p.status}
                </span>
            </td>
            </tr>
        ))}
        </tbody>

        </table>
      </div>

      {/* MODAL */}
      {selectedRow && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setSelectedRow(null)}   // click outside closes
        >

          <div
            className="bg-white rounded-2xl w-[420px] overflow-hidden shadow-lg"
            onClick={(e) => e.stopPropagation()} // prevent close on modal click
          >
            <div className="flex items-center justify-between px-5 py-4 border-b">

              <div className="flex items-center gap-2">
                <FiFileText className="text-blue-500" />
                <h2 className="font-semibold text-gray-900">
                  Payment Details
                </h2>
              </div>

              <button
                onClick={() => setSelectedRow(null)}
                className="text-gray-500 hover:text-black"
              >
                <FiX />
              </button>

            </div>

            {/* BODY */}
            <div className="p-5 space-y-3 text-sm">

              <div className="grid grid-cols-2 gap-3">

                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-400">ID</p>
                  <p className="font-medium">{selectedRow.id}</p>
                </div>

                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-400">Type</p>
                  <p className="font-medium">{selectedRow.type}</p>
                </div>

                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-400">Date</p>
                  <p className="font-medium">{selectedRow.date}</p>
                </div>

                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-400">Amount</p>
                  <p className="font-medium">
                    ₹ {selectedRow.amount.toLocaleString()}
                  </p>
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

export default Payments;