
import { streamObject } from "ai";
import { google } from "@ai-sdk/google";
import { NextResponse } from "next/server";
import { taskSchema } from "./schema";

export async function POST(req: Request) {
    try {
        const {task} = await req.json()

        const result = await streamObject({
            model: google("gemini-1.5-flash"),
            schema: taskSchema,
            prompt: `Generate ways to carry out ${task} and how long it will take.
            Each task must have:
      - title (short, clear)
      - priority (High, Medium, Low)
      - dueDate (YYYY-MM-DD format, realistic future date)
      Return them inside a "tasks" array.`
        })

        return result.toTextStreamResponse()
    } catch (err) {
        console.error(err)
        return NextResponse.json({message: "An error occurd"}, {status: 500})
    }
};
