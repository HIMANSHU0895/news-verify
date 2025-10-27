import React, { useState } from "react";
import Summary from "./Summary";

export default function NewsForm() {
  const [news, setNews] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:8000/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: news }),
    });

    const data = await response.json();
    setResult(data);
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          className="w-full p-3 border rounded"
          placeholder="Enter news article..."
          rows={6}
          value={news}
          onChange={(e) => setNews(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Verify News
        </button>
      </form>

      {result && (
        <div className="mt-6 p-4 border rounded">
          <h2 className="text-lg font-semibold">
            Prediction:{" "}
            <span
              className={`${
                result.prediction === "true" ? "text-green-600" : "text-red-600"
              }`}
            >
              {result.prediction.toUpperCase()}
            </span>
          </h2>

          {result.prediction === "true" && result.summary && (
            <Summary summary={result.summary} />
          )}
        </div>
      )}
    </div>
  );
}
