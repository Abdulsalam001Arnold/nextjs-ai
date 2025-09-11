import { NextResponse } from "next/server";
import { google } from "@ai-sdk/google";
import { streamObject } from "ai";
import { recipeSchema } from "./schema";

export async function POST(req: Request) {
  try {
    const { dish } = await req.json();

    const result = await streamObject({
      model: google("gemini-1.5-flash"),
      schema: recipeSchema,
      prompt: `Generate a recipe for ${dish}`,
    });
    return result.toTextStreamResponse();
  } catch (err) {
    console.error(err)
    return NextResponse.json({message: "Failed"}, {status: 500})
  }
}
