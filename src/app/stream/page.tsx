"use client";

import { useCompletion } from "@ai-sdk/react";
import { useRef, useEffect } from "react";

export default function Page() {
  const {
    input,
    handleInputChange,
    handleSubmit,
    completion,
    isLoading,
    error,
    stop,
    setInput,
  } = useCompletion({
    api: "/api/stream-text",
  });

  const responseRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new completion arrives
  useEffect(() => {
    if (responseRef.current) {
      responseRef.current.scrollTop = responseRef.current.scrollHeight;
    }
  }, [completion, isLoading]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      setInput("");
      handleSubmit(e as any);
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-2xl mx-auto">
      {/* Title */}
      <h1 className="text-2xl font-bold text-center p-4 border-b">
        AI Text Generator
      </h1>

      {/* Response Area */}
      <div
        ref={responseRef}
        className="flex-1 overflow-y-auto p-4 bg-gray-50 border-b whitespace-pre-wrap"
      >
        {completion ? completion : isLoading ? "Loading..." : "Start typing..."}
      </div>

      {/* Error */}
      {error && (
        <div className="text-center text-red-600 p-2">{error.message}</div>
      )}

      {/* Input & Button pinned at bottom */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setInput("");
          handleSubmit(e);
        }}
        className="flex gap-2 p-4 border-t bg-white"
      >
        <textarea
          value={input}
          onChange={handleInputChange}
          onKeyDown={onKeyDown}
          placeholder="Type your prompt... (Enter to send, Shift+Enter for new line)"
          className="flex-1 p-2 border rounded resize-none focus:outline-none"
          rows={2}
        />

        {isLoading ? (
          <button
            type="button"
            onClick={stop}
            className="px-4 py-2 bg-red-600 text-white rounded"
          >
            Stop
          </button>
        ) : (
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Send
          </button>
        )}
      </form>
    </div>
  );
}
