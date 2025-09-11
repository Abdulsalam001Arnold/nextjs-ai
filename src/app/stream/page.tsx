"use client";

import { useCompletion } from "@ai-sdk/react";

export default function page() {
  const { input, handleInputChange, handleSubmit, completion, isLoading, error, stop, setInput } =
    useCompletion({
      api: "/api/stream-text",
    });

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">AI Text Generator</h1>

      <form onSubmit={(e) => {
        e.preventDefault()
        setInput('')
        handleSubmit(e)
      }} className="mb-4">
        <textarea
          value={input}
          onChange={handleInputChange}
          placeholder="Type your prompt..."
          className="w-full p-2 border rounded mb-2"
        />
        {isLoading ? (
          <button
          onClick={stop}
          className="px-4 py-2 bg-red-600 text-white rounded"
        >
          Stop
        </button>
        ):(
        <button
          type="submit"
          
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Generate
        </button>
        )}
      </form>

 
      <div className="p-3 border rounded bg-gray-50 whitespace-pre-wrap min-h-[4rem]">
        {completion || (isLoading && "Loading...")}
      </div>

      {error && (
        <div className="mt-4 text-center text-red-600">{error.message}</div>
      )}
    </div>
  );
}
