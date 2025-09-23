
'use client';
import { experimental_useObject as useObject } from "@ai-sdk/react";
import { useState, useEffect, useRef, FormEvent } from "react";
import { recipeSchema } from "@/app/api/structured-data/schema";
export default function page() {
    
    const [dishName, setDishName] = useState("")
    const responseRef = useRef<HTMLDivElement>(null);
    const {submit, stop, error, isLoading, object} = useObject({
        api: "/api/structured-data",
        schema: recipeSchema
      })

  useEffect(() => {
    if (responseRef.current) {
      responseRef.current.scrollTop = responseRef.current.scrollHeight;
    }
  }, [object]);

  

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    submit({dish: dishName})
    setDishName("")
  }
    const keydown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if(e.key === "Enter" && !e.shiftKey){
            e.preventDefault()
            setDishName("")
            handleSubmit(e as any)
        }
    }

    return(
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
       {object?.recipe && (
        <div className="">
            <h2>
                Name: {object.recipe.name}
            </h2>

        <div className="">
            <h3>
                Ingredients
            </h3>

                {object.recipe.ingredients?.map((ingredient, index) => (
                    <div key={index} className="">
                <span>
                    {ingredient?.name}
                </span>

                <span>
                    {ingredient?.amount}
                </span>
                    </div>
            ))}
        </div>

            <div className="">
                <h2>
                    Steps
                </h2>
                <ul className="list-item">
                {object.recipe.steps?.map((step, index) => (
                    <li key={index} className="mb-3">
                      {index + 1}:  {step}
                    </li>
                ))}
                </ul>
            </div>
        </div>
       )}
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
          value={dishName}
          onChange={(e) => setDishName(e.target.value)}
          onKeyDown={keydown}
          placeholder="Generate your recipe..."
          className="flex-1 p-2 border rounded resize-none focus:outline-none"
          rows={2}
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
            disabled={isLoading}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Generate
          </button>
        )}
      </form>
    </div>
    )
};
