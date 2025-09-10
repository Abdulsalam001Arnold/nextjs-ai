import { NextResponse } from "next/server";
import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import { google } from "@ai-sdk/google";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    const result = await generateText({
      model: google("gemini-1.5-flash"),
      prompt,
    });

    return NextResponse.json({ output: result.text }, { status: 200 });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ status: 500, message: err.message });
  }
}
