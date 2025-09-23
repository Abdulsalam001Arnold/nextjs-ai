
import { google } from "@ai-sdk/google";
import { openai } from "@ai-sdk/openai";
import { experimental_generateImage as generateImage } from "ai";
import { NextResponse } from "next/server";


export async function POST(request: Request) {
    try{
        const { prompt } = await request.json();
        const { image } = await generateImage({
            model: openai.imageModel("dall-e-3"),
            prompt,
            size: "1024x1024",
        })
        return NextResponse.json(image.base64)
    }catch(error){
        console.error(error instanceof Error);
        return NextResponse.json({ error: "Failed to generate image" }, { status: 500 });
    }
}