
import { google } from "@ai-sdk/google";
import { NextResponse } from "next/server";
import { UIMessage, convertToModelMessages, streamText } from "ai";

export async function POST(req: Request) {
    try {
        const { messages }:{messages: UIMessage[]} = await req.json()
        const recentMessages = messages.slice(-8)
        const result = await streamText({
            model: google("gemini-1.5-flash"),
            messages: convertToModelMessages(recentMessages),
        })
        return result.toUIMessageStreamResponse()
    } catch (err) {
        console.error(err)
        return NextResponse.json({message: "Failed"}, {status: 500})
    }
    
};
