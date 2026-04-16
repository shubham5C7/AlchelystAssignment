import React, { useState } from "react";
import appData from "../data/appData.json";
import PageHeader from "../components/PageHeader";
import { FiFileText, FiCheck } from "react-icons/fi";
import { useSearch } from "../context/SearchContext";

const progressColor = (val) => {
  if (val >= 90) return "bg-green-500";
  if (val >= 60) return "bg-orange-400";
  if (val >= 30) return "bg-blue-400";
  return "bg-red-400";
};

const NavWorkflows = () => {
  const [selectedRow, setSelectedRow] = useState(null);
   const { search } = useSearch();


  const filteredData = appData.navWorkflows.filter((row) =>
  `${row.fund} ${row.entity} ${row.workflow} ${row.valueDate}`
    .toLowerCase()
    .includes(search.toLowerCase())
);
 
  return (
    <div>
      <PageHeader title="NAV Overview" />
      <div className="bg-white rounded-lg shadow overflow-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-xs text-gray-400 uppercase">
              <th className="text-left px-4 py-3">Fund & Entity</th>
              <th className="text-left px-4 py-3">Workflow</th>
              <th className="text-left px-4 py-3">Value Date</th>
              <th className="text-left px-4 py-3">Progress</th>
              <th className="text-left px-4 py-3">Status Checkpoints</th>
            </tr>
          </thead>

          <tbody>
            { filteredData.map((row, i) => (
              <tr
                key={i}
                onClick={() => setSelectedRow(row)}
                className="border-b hover:bg-gray-50 cursor-pointer transition"
              >
                <td className="px-4 py-3">
                  <p className="font-semibold text-gray-800">{row.fund}</p>
                  <p className="text-xs text-gray-400">{row.entity}</p>
                </td>

                <td className="px-4 py-3 text-gray-600">
                  {row.workflow}
                </td>

                <td className="px-4 py-3 text-gray-600">
                  {row.valueDate}
                </td>

                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-28 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${progressColor(row.progress)}`}
                        style={{ width: `${row.progress}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500">
                      {row.progress}%
                    </span>
                  </div>
                </td>

                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-2">
                    {row.status.map((s, idx) => (
                      <span
                        key={idx}
                        className="flex items-center gap-1 text-xs text-gray-600"
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            s.type === "done"
                              ? "bg-green-400"
                              : s.type === "warn"
                              ? "bg-orange-400"
                              : "bg-gray-400"
                          }`}
                        />
                        {s.label}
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
        <div
          className="fixed inset-0 flex items-center justify-center z-50"
          style={{
            background: "rgba(0,0,0,0.55)",
            backdropFilter: "blur(4px)",
          }}
        >
          <div className="bg-white rounded-2xl border border-gray-200 w-[480px] overflow-hidden">

            <div className="flex items-center justify-between px-6 py-4 border-b">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                  <FiFileText size={15} className="text-blue-500" />
                </div>
                <span className="text-sm font-medium">
                  Workflow Details
                </span>
              </div>

              <button
                onClick={() => setSelectedRow(null)}
                className="text-gray-500 hover:text-black"
              >
                ✕
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-gray-400">Fund</p>
                  <p className="font-medium">{selectedRow.fund}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">Entity</p>
                  <p className="font-medium">{selectedRow.entity}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">Workflow</p>
                  <p className="font-medium">{selectedRow.workflow}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">Value Date</p>
                  <p className="font-medium">{selectedRow.valueDate}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-2">Status</p>
                <div className="flex flex-wrap gap-2">
                  {selectedRow.status.map((s, idx) => (
                    <span
                      key={idx}
                      className="flex items-center gap-1 px-2 py-1 text-xs bg-gray-100 rounded"
                    >
                      {s.label}
                      {s.type === "done" && <FiCheck size={10} />}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Progress</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-400 h-2 rounded-full"
                    style={{ width: `${selectedRow.progress}%` }}
                  />
                </div>
                <p className="text-xs mt-1">{selectedRow.progress}%</p>
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => setSelectedRow(null)}
                  className="flex-1 border rounded py-2 text-sm"
                >
                  Cancel
                </button>

                <button className="flex-1 bg-black text-white rounded py-2 text-sm">
                  Open Workflow
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavWorkflows;