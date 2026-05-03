"use client";

import Link from "next/link";
import { ArrowLeft, CheckCircle, MapPin, Calendar, User } from "lucide-react";
import VotingBoothScene from "@/components/VotingBoothScene";
import CaptionBar from "@/components/CaptionBar";
import { useAppContext } from "@/context/AppContext";

const STEPS = [
  { id: 1, title: "Polling Booth", desc: "No phones or photos. Maintain silence.", icon: User },
  { id: 2, title: "Required IDs", desc: "Bring Voter ID, Aadhaar, PAN, or Passport.", icon: CheckCircle },
  { id: 3, title: "EVM Instructions", desc: "Find your candidate's symbol on the ballot.", icon: Calendar },
  { id: 4, title: "Casting Vote", desc: "Press the Blue Button. Wait for beep & red light.", icon: MapPin },
];

export default function ReadPage() {
  const { currentStep, setCurrentStep, zipCode } = useAppContext();

  return (
    <main className="min-h-screen flex flex-col items-center p-6 md:p-12 pb-40 text-white bg-zinc-950">
      <div className="w-full max-w-5xl flex flex-col items-center">
        <div className="w-full flex justify-start mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors focus:ring-4 focus:ring-emerald-500 rounded-lg p-2">
            <ArrowLeft size={24} />
            <span className="text-xl font-medium">Back to Home</span>
          </Link>
        </div>

        <div className="w-full text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-emerald-400">Read Mode</h1>
          <p className="text-xl text-zinc-300 font-medium max-w-2xl mx-auto mb-4">
            High-contrast visual flow. Use your keyboard to navigate through the steps.
          </p>
          {zipCode && (
            <div className="inline-block bg-emerald-900/20 border border-emerald-500/30 rounded-full px-6 py-2 text-emerald-400 text-sm font-bold shadow-[0_0_15px_rgba(16,185,129,0.2)]">
              Closest Booth Found for Zip: {zipCode}
            </div>
          )}
        </div>

        {/* Interactive Progress Bar */}
        <div className="w-full bg-zinc-900 border border-zinc-800 rounded-3xl p-8 mb-12 shadow-xl">
          <h2 className="text-2xl font-bold mb-8 text-center text-white">Your Voter Journey</h2>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 relative">
            <div className="hidden md:block absolute top-1/2 left-8 right-8 h-2 bg-zinc-800 -translate-y-1/2 z-0 rounded-full"></div>

            {STEPS.map((step, index) => {
              const Icon = step.icon;
              const isActive = index <= currentStep;
              return (
                <button
                  key={step.id}
                  onClick={() => setCurrentStep(index)}
                  className="z-10 flex flex-col items-center gap-4 focus:outline-none focus:ring-4 focus:ring-emerald-500 rounded-xl p-2 transition-all bg-zinc-900"
                  aria-label={`Go to step ${step.title}`}
                >
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center border-4 transition-colors ${isActive ? "bg-emerald-500 border-emerald-400 text-black shadow-[0_0_20px_rgba(16,185,129,0.5)]" : "bg-zinc-800 border-zinc-700 text-zinc-500"
                    }`}>
                    <Icon size={32} strokeWidth={isActive ? 3 : 2} />
                  </div>
                  <div className="text-center">
                    <span className={`block font-bold text-lg ${isActive ? "text-emerald-400" : "text-zinc-500"}`}>{step.title}</span>
                    <span className={`block text-sm ${isActive ? "text-white" : "text-zinc-600"}`}>{step.desc}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Voting Booth Elements */}
        <div className="w-full mb-12">
          <VotingBoothScene />
        </div>

      </div>

      <CaptionBar text={`${STEPS[currentStep].title}: ${STEPS[currentStep].desc}`} />
    </main>
  );
}
