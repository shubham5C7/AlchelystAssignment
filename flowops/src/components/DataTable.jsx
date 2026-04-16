import React from "react";

const progressColor = (val) => {
  if (val >= 90) return "bg-green-500";
  if (val >= 60) return "bg-orange-400";
  if (val >= 30) return "bg-blue-400";
  return "bg-red-400";
};

const DataTable = ({ headers, rows }) => {
  return (
    <div className="bg-white rounded-lg shadow overflow-auto">
      <table className="w-full text-sm">
        
        <thead>
          <tr className="border-b text-xs text-gray-400 uppercase">
            {headers.map((h, i) => (
              <th key={i} className="text-left px-4 py-3">{h}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b hover:bg-gray-50">

              {/* Fund & Entity */}
              <td className="px-4 py-3">
                <p className="font-semibold">{row.fund}</p>
                <p className="text-xs text-gray-400">{row.entity}</p>
              </td>

              {/* Workflow */}
              <td className="px-4 py-3">{row.workflow}</td>

              {/* Date */}
              <td className="px-4 py-3">{row.valueDate}</td>

              {/* Progress */}
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="w-28 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${progressColor(row.progress)}`}
                      style={{ width: `${row.progress}%` }}
                    />
                  </div>
                  <span className="text-xs">{row.progress}%</span>
                </div>
              </td>

              {/* Status */}
              <td className="px-4 py-3">
                <div className="flex flex-wrap gap-2">
                  {row.status?.map((s, idx) => (
                    <span key={idx} className="text-xs flex items-center gap-1">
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
  );
};

export default DataTable;