
'use client'
import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react"
import { useChat } from "@ai-sdk/react"

export default function page() {
    const [input, setInput] = useState("")
    const {messages, stop, error, sendMessage, status} = useChat()
    const responseRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    if (responseRef.current) {
      responseRef.current.scrollTop = responseRef.current.scrollHeight;
    }
  }, [messages, status === "streaming"]);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        sendMessage({text:input})
        setInput("")
    }

    const keydown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if(e.key === "Enter" && !e.shiftKey){
            e.preventDefault()
            setInput("")
            handleSubmit(e as any)
        }
    }

    return(
        <div className="flex flex-col h-screen max-w-2xl mx-auto">
      {/* Title */}
      <h1 className="text-2xl font-bold text-center p-4 border-b">
        AI Text Generator
      </h1>

      {
        status === "submitted" || status === "streaming" && (
            <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
            </div>
        )
      }
      {/* Response Area */}
      <div
        ref={responseRef}
        className="flex-1 overflow-y-auto p-4 bg-gray-50 border-b whitespace-pre-wrap"
      >
        {messages.map((message) => (
            <div key={message.id} className="">
                {message.role === 'user' ? "YOU:" : "AI"}
            <div className="">
                {message.parts.map((part, index) => {
                    switch(part.type) {
                        case "text": 
                        return <div key={`${message.id} - ${index}`} className="">{part.text}</div>;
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
        onSubmit={handleSubmit}
        className="flex gap-2 p-4 border-t bg-white"
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={keydown}
          placeholder="Wha do you need?..."
          className="flex-1 p-2 border rounded resize-none focus:outline-none"
          rows={2}
        />
        {status === "streaming" ? (
            <button
            onClick={stop}
            className="px-4 py-2 bg-red-600 text-white rounded"
          >
            Stop
          </button>
        ):(
            <button
            type="submit"
            disabled={status !== "ready"}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Send
          </button>
        )}
          
      </form>
    </div>
    )
};
