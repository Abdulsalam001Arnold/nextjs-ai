
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";


export default function page() {

    const [prompt, setPrompt] = useState("");
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const responseRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
      if (responseRef.current) {
        responseRef.current.scrollTop = responseRef.current.scrollHeight;
      }
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsGenerating(true)
        setError(null)
        try {
            const response = await fetch("/api/generate-image", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ prompt }),
            })
            if (!response.ok) {
                throw new Error("Failed to generate image")
            }
            const data = await response.json()
            setImageSrc(`data:image/png;base64,${data}`)
            setIsGenerating(false)
        } catch (err) {
            setError(err instanceof Error ? err.message : "An error occurred")
        }finally{
            setIsGenerating(false)
        }
    }
  
    const keydown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        setPrompt("");
        handleSubmit(e as any);
      }
    };
  

  
    return (
      <div className="flex flex-col h-screen max-w-2xl mx-auto">
        {/* Title */}
        <h1 className="text-2xl font-bold text-center p-4 border-b">
          AI Image Generator
        </h1>
  
        {isGenerating && (
            <div className="flex justify-center items-center h-full">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
            </div>
        )}

        {/* Response Area */}
        <div
          ref={responseRef}
          className="flex-1 overflow-y-auto p-4 bg-gray-50 border-b whitespace-pre-wrap">
          {imageSrc && <Image src={imageSrc} alt="Generated Image" className="w-full h-auto" width={1024} height={1024} />}
        </div>
  
        {/* Error */}
        {error && (
          <div className="text-center text-red-600 p-2">{error}</div>
        )}
  
        {/* prompt & Button pinned at bottom */}
        <form
          onSubmit={handleSubmit}
          className="flex gap-2 p-4 border-t bg-white">
          <div className="flex flex-col">
            
  
            <input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={keydown}
              placeholder="What image do you want to generate?..."
              className="flex-1 p-2 border rounded focus:outline-none"
            />
          </div>
  
         
            <button
              type="submit"
              disabled={isGenerating}
              className="px-4 py-2 bg-blue-600 text-white rounded">
              {isGenerating ? "Generating..." : "Generate"}
            </button>
        </form>
      </div>
    );
}