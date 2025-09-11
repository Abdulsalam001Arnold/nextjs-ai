
import { google } from "@ai-sdk/google";
import { streamText, UIMessage, convertToModelMessages } from "ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { messages }:{messages: UIMessage[]} = await req.json()
        const recentMessages = messages.slice(-8)

        const systemPrompt: UIMessage = {
            id: "mentor",
            role: "system",
            parts: [
                {
                    type: "text",
                    text: `
You are a friendly senior software developer.
- Explain code concepts and use cases.
- Give short code examples.
- Ask a follow-up question.
      `,
                  },
            ]
          };

          
        const result = await streamText({
            model: google("gemini-1.5-flash"),
            messages: convertToModelMessages([systemPrompt, ...recentMessages]),
        })

        result.usage.then((usage) => (
            console.log({
                inputToken: usage.inputTokens,
                outputToken: usage.outputTokens,
                totalTokens: usage.totalTokens
            })
        ))

        return result.toUIMessageStreamResponse()
    } catch (err) {
        console.error(err)
        return NextResponse.json({message: "Failed"}, {status: 500})
    }
};
