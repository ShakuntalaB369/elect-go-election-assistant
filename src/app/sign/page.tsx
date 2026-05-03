"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Video, AlertTriangle, CheckSquare, Camera } from "lucide-react";
import SignLanguageGuide from "@/components/SignLanguageGuide";
import MediaPipeWebcam from "@/components/MediaPipeWebcam";

export default function SignPage() {
  const [showCamera, setShowCamera] = useState(false);

  return (
    <main className="min-h-screen flex flex-col items-center p-6 md:p-12 text-white bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-800 via-zinc-950 to-black">
      <div className="w-full max-w-4xl flex flex-col items-center">
        <div className="w-full flex justify-start mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors bg-zinc-900/50 p-2 px-4 rounded-xl border border-zinc-700/50">
            <ArrowLeft size={24} />
            <span className="text-xl font-medium">Back to Home</span>
          </Link>
        </div>

        <div className="w-full text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Sign Language Mode</h1>
          <p className="text-xl text-zinc-400 font-medium max-w-2xl mx-auto">
            Learn how to vote using the EVM, and interact with our AI using Sign Language.
          </p>
        </div>

        {!showCamera ? (
          <div className="w-full space-y-8">
            {/* 3D Sign Language Guide */}
            <div className="bg-zinc-900/80 backdrop-blur-md border border-zinc-700/50 rounded-[2.5rem] p-8 shadow-2xl">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-blue-400">
                <Video /> How to use the EVM Machine
              </h2>
              <SignLanguageGuide />
              <p className="text-lg text-zinc-300 leading-relaxed mt-8">
                <strong>Instructions:</strong> Look at the ballot paper on the EVM. Find the symbol and name of the candidate you want to vote for. Press the <span className="text-blue-400 font-bold">Blue Button</span> located directly next to their name. A red light will glow, and you will hear a long beep sound confirming your vote.
              </p>
            </div>

            {/* Warnings and Reminders */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-zinc-900/80 backdrop-blur-md border border-zinc-700/50 rounded-3xl p-6 shadow-xl">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2 text-yellow-400">
                  <CheckSquare /> Required ID Proofs
                </h3>
                <ul className="list-disc list-inside text-zinc-300 space-y-2">
                  <li>Voter ID Card (EPIC)</li>
                  <li>Aadhaar Card</li>
                  <li>PAN Card or Driving License</li>
                  <li>Passport</li>
                </ul>
              </div>
              <div className="bg-zinc-900/80 backdrop-blur-md border border-zinc-700/50 rounded-3xl p-6 shadow-xl">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2 text-red-400">
                  <AlertTriangle /> Booth Decorum
                </h3>
                <ul className="list-disc list-inside text-zinc-300 space-y-2">
                  <li>No mobile phones allowed inside the booth.</li>
                  <li>Maintain silence and discipline.</li>
                  <li>Do not photograph the EVM.</li>
                  <li>Follow the polling officer's instructions.</li>
                </ul>
              </div>
            </div>

            {/* Interactive Mode Opt-In */}
            <div className="flex flex-col items-center mt-12 bg-blue-900/20 border border-blue-500/30 rounded-3xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-4 text-white">Have questions?</h3>
              <p className="text-zinc-300 mb-8 max-w-lg">
                Start the interactive assistant to ask questions using Sign Language. This will request permission to use your camera.
              </p>
              <button
                onClick={() => setShowCamera(true)}
                className="bg-blue-600 hover:bg-blue-500 text-white text-xl font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] transition-all flex items-center gap-3"
              >
                <Camera size={28} />
                Allow Camera & Start
              </button>
            </div>
          </div>
        ) : (
          <div className="w-full flex flex-col items-center animate-in fade-in zoom-in duration-500">
            <button
              onClick={() => setShowCamera(false)}
              className="mb-6 text-zinc-400 hover:text-white underline underline-offset-4"
            >
              Cancel and go back to instructions
            </button>
            <MediaPipeWebcam />
          </div>
        )}
      </div>
    </main>
  );
}
