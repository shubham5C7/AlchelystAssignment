import React, { useState } from "react";
import appData from "../data/appData.json";
import PageHeader from "../components/PageHeader";

import { FiFileText, FiX } from "react-icons/fi";
import { useSearch } from "../context/SearchContext";

const OtherWorkflows = () => {
  const [selectedRow, setSelectedRow] = useState(null);
  const { search } = useSearch();

  const filteredData = (appData.otherWorkflows || []).filter((o) =>
  `${o.fund} ${o.entity} ${o.name} ${o.valueDate} ${o.status}`
    .toLowerCase()
    .includes(search.toLowerCase())
);

  return (
    <div>
      <PageHeader title="Other Workflows" />

      <div className="bg-white rounded-lg shadow overflow-auto">
        <table className="w-full text-sm">

          <thead>
            <tr className="border-b text-xs text-gray-400 uppercase">
              <th className="text-left px-4 py-3">Fund</th>
              <th className="text-left px-4 py-3">Name</th>
              <th className="text-left px-4 py-3">Value Date</th>
              <th className="text-left px-4 py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.map((o, i) => (
              <tr
                key={i}
                onClick={() => setSelectedRow(o)}
                className="border-b hover:bg-gray-50 cursor-pointer"
              >
                <td className="px-4 py-3">
                  <p className="font-semibold">{o.fund}</p>
                  <p className="text-xs text-gray-400">{o.entity}</p>
                </td>

                <td className="px-4 py-3">{o.name}</td>
                <td className="px-4 py-3">{o.valueDate}</td>

                <td className="px-4 py-3">
                  <div className="flex gap-2 flex-wrap">
                    {o.status.map((s, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-1 rounded bg-gray-100"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {selectedRow && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-white rounded-2xl w-[480px] overflow-hidden shadow-lg">

            {/* Header */}
            <div className="flex justify-between items-center px-5 py-4 border-b">
              <div className="flex items-center gap-2">
                <FiFileText className="text-blue-500" />
                <h2 className="font-semibold">Workflow Details</h2>
              </div>

              <button onClick={() => setSelectedRow(null)}>
                <FiX />
              </button>
            </div>

            <div className="p-5 space-y-3 text-sm">

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-400">Fund</p>
                  <p className="font-medium">{selectedRow.fund}</p>
                </div>

                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-400">Entity</p>
                  <p className="font-medium">{selectedRow.entity}</p>
                </div>

                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-400">Name</p>
                  <p className="font-medium">{selectedRow.name}</p>
                </div>

                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-400">Value Date</p>
                  <p className="font-medium">{selectedRow.valueDate}</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-gray-400 mb-1">Status</p>
                <div className="flex flex-wrap gap-2">
                  {selectedRow.status.map((s, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-gray-100 rounded text-xs"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>
      )}
    </div>
  );
};

export default OtherWorkflows;