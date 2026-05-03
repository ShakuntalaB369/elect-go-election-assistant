"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AudioGuide from "@/components/AudioGuide";
import { useAppContext } from "@/context/AppContext";

export default function ListenPage() {
  const { zipCode } = useAppContext();
  
  return (
    <main className="min-h-screen flex flex-col items-center p-6 md:p-12 text-white">
      <div className="w-full max-w-4xl flex flex-col items-center">
        <div className="w-full flex justify-start mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft size={24} />
            <span className="text-xl font-medium">Back to Home</span>
          </Link>
        </div>

        <div className="w-full text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-yellow-400">Audio Roadmap</h1>
          <p className="text-xl text-zinc-400 font-medium max-w-2xl mx-auto mb-4">
            Your step-by-step audio-guided voter journey.
          </p>
          {zipCode && (
            <div className="inline-block bg-zinc-900 border border-zinc-800 rounded-full px-4 py-1 text-zinc-400 text-sm">
              Booth located for: <span className="text-yellow-400 font-bold">{zipCode}</span>
            </div>
          )}
        </div>

        <AudioGuide />
      </div>
    </main>
  );
}
