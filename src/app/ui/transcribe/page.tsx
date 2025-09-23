"use client";
import { useState, useRef, FormEvent } from "react";
import { LuAudioLines } from "react-icons/lu";

interface TranscriptResult {
  text: string;
  segments?: Array<{ start: number; end: number; text: string }>;
  durationInSeconds: number;
  language?: string;
}
export default function page() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [transcript, setTranscript] = useState<TranscriptResult | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if(file) {
        setSelectedFile(file);
        setError(null);
        setError(null);
    }
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectedFile) {
      return setError("No audio file selected!");
    }
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("audio", selectedFile);
      const response = await fetch("/api/transcribe-audio", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) throw new Error("Failed to transcribe audio");
      const data = await response.json();
      setTranscript(data);
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setError(null);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
      setTranscript(null);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-8">Transcribe Audio</h1>

      {loading && (
        <div className="animate-spin w-4 h-4 border-2 border-black"></div>
      )}

      {/* Response Area */}
      {transcript && !loading && (
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50 border-b whitespace-pre-wrap">
            {error && (<p className="text-red-600 text-lg">
            {error}
            </p>)}

            <div className="flex flex-col gap-4">
                <h3>Transcript:</h3>

                <p>
                    {transcript.text}
                </p>

                {transcript.language && (
                    <p className="italic text-sm mt-[1rem]">Language: {transcript.language}</p>
                )}

                {transcript.durationInSeconds && (
                    <p className="mt-[1rem]">
                        Duration: {transcript.durationInSeconds.toFixed(1)} seconds
                    </p>
                )}
            </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center w-full max-w-md">
        <input
          ref={fileInputRef}
          onChange={handleFileChange}
          id="audio-upload"
          type="file"
          name="audio"
          accept="audio/*"
          className="mb-4 hidden"
        />
        <label htmlFor="audio-upload">
          {selectedFile
            ? "Selected file: " + selectedFile.name
            : "Choose an audio file"}
        </label>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded">
          Upload and Transcribe
        </button>
      </form>
    </div>
  );
}
