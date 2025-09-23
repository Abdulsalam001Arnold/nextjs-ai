'use client';

import { experimental_useObject as useObject } from "@ai-sdk/react";
import { FormEvent, useEffect, useRef, useState } from "react";
import { taskSchema } from "../../api/structured-array/schema";

export default function Page() {
  const responseRef = useRef<HTMLDivElement>(null);
  const [taskName, setTaskName] = useState("");

  const { submit, stop, object, error, isLoading } = useObject({
    api: "/api/structured-array",
    schema: taskSchema,
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!taskName.trim()) return;
    submit({ task: taskName });
    setTaskName("");
  };

  useEffect(() => {
    if (responseRef.current) {
      responseRef.current.scrollTop = responseRef.current.scrollHeight;
    }
  }, [object, isLoading]);

  return (
    <div className="flex flex-col h-screen max-w-2xl mx-auto">
      {/* Response Area */}
      <div
        ref={responseRef}
        className="flex-1 overflow-y-auto p-4 bg-gray-50 border-b whitespace-pre-wrap"
      >
        {isLoading && <p className="text-gray-400">Generating tasks...</p>}

        {object?.tasks?.length ? (
          object.tasks.map((task, index) => (
            <div key={index} className="mb-4">
              <h2 className="font-semibold text-lg">{task?.title}</h2>
              <p className="text-sm">Priority: {task?.priority}</p>
              <p className="text-sm">Due: {task?.dueDate}</p>
            </div>
          ))
        ) : (
          !isLoading && (
            <p className="text-gray-400 text-center">
              No tasks generated yet. Enter something below to get started.
            </p>
          )
        )}

        {error && (
          <p className="text-red-600 mt-4 text-center">
            {error.message || "Something went wrong"}
          </p>
        )}
      </div>

      {/* Input Area */}
      <form
        onSubmit={handleSubmit}
        className="flex gap-2 p-4 border-t bg-white"
      >
        <textarea
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          placeholder="Describe your task list..."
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
            disabled={isLoading}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Generate
          </button>
        )}
      </form>
    </div>
  );
}
