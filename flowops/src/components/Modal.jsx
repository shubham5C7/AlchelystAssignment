    import React from "react";

    const formatKey = (key) => {
    return key
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, (str) => str.toUpperCase());
    };

    const Modal = ({ data, onClose }) => {
    if (!data) return null;

    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">

        {/* Modal Card */}
        <div className="bg-white rounded-2xl shadow-xl w-[520px] max-h-[80vh] flex flex-col">

            {/* Header */}
            <div className="flex items-center justify-between border-b px-5 py-3">
            <h2 className="text-lg font-semibold text-gray-800">
                Details
            </h2>

            <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-700 text-lg"
            >
                ✕
            </button>
            </div>

            {/* Content */}
            <div className="p-5 overflow-y-auto space-y-4">

            {Object.entries(data).map(([key, value], i) => (
                <div key={i} className="border-b pb-3 last:border-none">

                {/* Key */}
                <p className="text-xs text-gray-400 mb-1">
                    {formatKey(key)}
                </p>

                {/* Value */}
                {Array.isArray(value) ? (
                    <div className="flex flex-wrap gap-2">
                    {value.map((v, idx) => (
                        <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 rounded-md text-xs text-gray-700"
                        >
                        {typeof v === "object"
                            ? `${v.label || ""} ${v.type ? `(${v.type})` : ""}`
                            : v}
                        </span>
                    ))}
                    </div>
                ) : (
                    <p className="text-sm font-medium text-gray-800">
                    {value || "-"}
                    </p>
                )}

                </div>
            ))}

            </div>

            {/* Footer */}
            <div className="border-t px-5 py-3 flex justify-end">
            <button
                onClick={onClose}
                className="px-4 py-1.5 text-sm bg-blue-500 text-white rounded-md hover:bg-blue-600"
            >
                Close
            </button>
            </div>

        </div>
        </div>
    );
    };

    export default Modal;