import React from "react";

export default function Summary({ summary }) {
  return (
    <div className="mt-4">
      <h3 className="text-md font-bold mb-2">Extractive Summary:</h3>
      <p className="bg-gray-100 p-3 rounded">{summary}</p>
    </div>
  );
}
