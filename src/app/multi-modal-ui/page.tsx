"use client";
import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import Image from "next/image";
import Link from "next/link";
import { title } from "process";

export default function page() {
  const [input, setInput] = useState("");
  const [files, setFiles] = useState<FileList | undefined>(undefined);
  const { messages, stop, error, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/multi-modal",
    }),
  });
  const responseRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (responseRef.current) {
      responseRef.current.scrollTop = responseRef.current.scrollHeight;
    }
  }, [messages, status === "streaming"]);

  const keydown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      setInput("");
      handleSubmit(e as any);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendMessage({ text: input, files });
    setInput("");
    setFiles(undefined);
  };

  return (
    <div className="flex flex-col h-screen max-w-2xl mx-auto">
      {/* Title */}
      <h1 className="text-2xl font-bold text-center p-4 border-b">
        AI Text Generator
      </h1>

      {status === "submitted" ||
        (status === "streaming" && (
          <div className="flex items-center gap-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
          </div>
        ))}
      {/* Response Area */}
      <div
        ref={responseRef}
        className="flex-1 overflow-y-auto p-4 bg-gray-50 border-b whitespace-pre-wrap">
        {messages.map((message) => (
          <div key={message.id} className="">
            {message.role === "user" ? "YOU:" : "AI"}
            <div className="">
              {message.parts.map((part, index) => {
                switch (part.type) {
                  case "text":
                    return (
                      <div key={`${message.id} - ${index}`} className="">
                        {part.text}
                      </div>
                    );
                  case "file":
                    if (part.mediaType.startsWith("image/")) {
                      return (
                        <div key={`${message.id} - ${index}`} className="my-2">
                          <Image
                            key={index}
                            src={part.url}
                            alt={part.filename ?? `attachment - ${index}`}
                            className="max-w-xs border"
                            width={500}
                            height={500}
                          />
                          <div className="text-sm text-gray-500">
                            {part.filename}
                          </div>
                        </div>
                      );
                    }
                    if(part.mediaType.startsWith("application/pdf")){
                        return(
                            <div key={`${message.id} - ${index}`} className="my-2">
                               <iframe key={index} src={part.url} title={part?.filename ?? `attachment - ${index}`} width={600} height={600}></iframe>
                            </div>
                        )
                    }
                    return null;
                  default:
                    return null;
                }
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Error */}
      {error && (
        <div className="text-center text-red-600 p-2">{error.message}</div>
      )}

      {/* Input & Button pinned at bottom */}
      <form
        // onSubmit={}
        className="flex gap-2 p-4 border-t bg-white">
        <div className="flex flex-col">
          <div className="">
            <label htmlFor="file-upload">
              <div className="px-4 py-2 bg-green-600 text-white rounded cursor-pointer">
                Upload Image:
                {files?.length ? ` ${files[0].name}` : " No file chosen"}
              </div>
            </label>
            <input
              multiple
              onChange={(event) => {
                if (event.target.files) {
                  setFiles(event.target.files);
                }
              }}
              ref={fileRef}
              id="file-upload"
              type="file"
              className="hidden"
            />
          </div>

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={keydown}
            placeholder="Wha do you need to create?..."
            className="flex-1 p-2 border rounded resize-none focus:outline-none"
            rows={2}
          />
        </div>

        {status === "streaming" ? (
          <button
            onClick={stop}
            className="px-4 py-2 bg-red-600 text-white rounded">
            Stop
          </button>
        ) : (
          <button
            type="submit"
            disabled={status !== "ready"}
            className="px-4 py-2 bg-blue-600 text-white rounded">
            Send
          </button>
        )}
      </form>
    </div>
  );
}
