
import {google} from '@ai-sdk/google'
import { openai } from '@ai-sdk/openai';
import { experimental_transcribe as transcribe } from 'ai';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const formData = await request.formData()
        const audioFile = formData.get("audio") as File

        if(!audioFile){
            return NextResponse.json({error: "No audio file provided"}, {status: 400})
        }

        const arrayBuffer = await audioFile.arrayBuffer()
        const unit8array = new Uint8Array(arrayBuffer)

        const result = await transcribe({
            model: openai.transcription("whisper-1"),
            audio: unit8array
        })

        return NextResponse.json(result)
    } catch (err) {
        console.error("Error processing request:", err);
        return NextResponse.json({error: "Internal server error"}, {status: 500})
    }
};
