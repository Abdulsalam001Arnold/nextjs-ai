"use client";

import { useState } from "react";

export default function page() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");

  const handleGenerate = async () => {
    const res = await fetch("/api/generate-text", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    const data = await res.json()

    setResult(data.output)

    console.log(data);
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">AI Text Generator</h1>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Type your prompt..."
        className="w-full p-2 border rounded mb-4"
      />
      <button
        onClick={handleGenerate}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Generate
      </button>

      {result && (
        <div className="mt-4 p-3 border rounded bg-gray-50">
        <h2 className="font-semibold mb-2">AI Output:</h2>
        <p>{result}</p>
      </div>
      )}
    </div>
  );
}
