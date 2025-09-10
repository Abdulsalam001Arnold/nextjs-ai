
import { streamText } from "ai";
import { google } from "@ai-sdk/google";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    

    try{
        const {prompt} = await req.json()

        const result = await streamText({
            model: google('gemini-1.5-flash'),
            prompt
        })

        return result.toUIMessageStreamResponse()
    }catch(err: any){
        console.error(err);
        return NextResponse.json({ status: 500, message: err.message });
    }
};
