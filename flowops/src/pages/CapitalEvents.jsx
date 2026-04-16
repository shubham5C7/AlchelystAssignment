import React, { useState } from "react";
import appData from "../data/appData.json";
import PageHeader from "../components/PageHeader";
import Modal from "../components/Modal";
import { useSearch } from "../context/SearchContext";

const statusStyle = (status) => {
  switch (status) {
    case "completed":
      return "bg-green-100 text-green-700";
    case "review":
      return "bg-orange-100 text-orange-700";
    case "initiated":
      return "bg-blue-100 text-blue-700";
    default:
      return "bg-gray-100 text-gray-600";
  }
};

const CapitalEvents = () => {
  const [selectedRow, setSelectedRow] = useState(null);

  const { search } = useSearch();

const filteredData = (appData.capitalEvents || []).filter((c) =>
  `${c.id} ${c.fund} ${c.type} ${c.date} ${c.status}`
    .toLowerCase()
    .includes(search.toLowerCase())
);

  return (
    <>
      <PageHeader title="Capital Events" />

      <div className="bg-white rounded-lg shadow overflow-auto">
        <table className="w-full text-sm">

          <thead>
            <tr className="border-b text-xs text-gray-400 uppercase">
              <th className="text-left px-4 py-3">ID</th>
              <th className="text-left px-4 py-3">Fund</th>
              <th className="text-left px-4 py-3">Type</th>
              <th className="text-left px-4 py-3">Value Date</th>
              <th className="text-left px-4 py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.map((c) => (
              <tr
                key={c.id}
                onClick={() => setSelectedRow(c)}
                className="border-b hover:bg-gray-50 cursor-pointer"
              >
                <td className="px-4 py-3">{c.id}</td>
                <td className="px-4 py-3 font-semibold">{c.fund}</td>
                <td className="px-4 py-3">{c.type}</td>
                <td className="px-4 py-3">{c.date}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-1 rounded ${statusStyle(c.status)}`}>
                    {c.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
      <Modal
        data={selectedRow}
        title="Capital Event Details"
        onClose={() => setSelectedRow(null)}
      />
    </>
  );
};

export default CapitalEvents;