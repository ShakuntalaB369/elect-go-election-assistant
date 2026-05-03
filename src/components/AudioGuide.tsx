"use client";

import { useState, useEffect } from "react";
import { Volume2, Mic } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

// Updated mock data with EVM instructions and document requirements
const MOCK_CIVIC_DATA = [
  "Step 1: Check your polling booth. Remember that mobile phones and photography are strictly prohibited inside the booth. Please maintain silence.",
  "Step 2: Required Documents. You must bring a valid photo ID, such as a Voter ID Card, Aadhaar Card, PAN Card, or Passport to cast your vote.",
  "Step 3: EVM Instructions. Look at the ballot paper on the EVM. Find the symbol of the candidate you want to vote for.",
  "Step 4: Casting your vote. Press the Blue Button located directly next to your candidate's name. A red light will glow, and you will hear a beep sound confirming your vote.",
];

export default function AudioGuide() {
  const { currentStep, setCurrentStep, t } = useAppContext();
  const [isPlaying, setIsPlaying] = useState(false);

  const handleTouch = () => {
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(50);
    }
  };

  const speak = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      // Small delay to ensure browser acknowledges user interaction
      setTimeout(() => {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.onend = () => setIsPlaying(false);
        utterance.onerror = (e) => {
          console.error("SpeechSynthesis error", e);
          setIsPlaying(false);
        };
        setIsPlaying(true);
        window.speechSynthesis.speak(utterance);
      }, 50);
    }
  };

  const playCurrentStep = () => {
    speak(MOCK_CIVIC_DATA[currentStep]);
  };

  const nextStep = () => {
    if (currentStep < MOCK_CIVIC_DATA.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <div className="w-full flex flex-col items-center gap-8">
      <div
        className={`bg-yellow-400 text-black rounded-[2rem] p-12 shadow-2xl w-full text-center select-none active:scale-[0.98] transition-all cursor-pointer border-4 ${isPlaying ? 'border-white shadow-[0_0_30px_rgba(250,204,21,0.6)]' : 'border-transparent'}`}
        onTouchStart={handleTouch}
        onClick={() => {
          handleTouch();
          playCurrentStep();
        }}
        aria-label="Tap here to read the current step out loud. Slide finger to feel haptic feedback."
      >
        <Volume2 size={64} className={`mx-auto mb-6 ${isPlaying ? 'animate-bounce' : ''}`} />
        <h2 className="text-4xl font-extrabold mb-4">{t("tap_to_listen")}</h2>
        <p className="text-2xl font-medium max-w-lg mx-auto leading-relaxed">
          {MOCK_CIVIC_DATA[currentStep]}
        </p>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => {
            handleTouch();
            if (currentStep > 0) setCurrentStep(currentStep - 1);
          }}
          className="px-8 py-4 bg-zinc-800 text-white rounded-full font-bold text-xl hover:bg-zinc-700 disabled:opacity-50 transition-colors"
          disabled={currentStep === 0}
        >
          {t("previous")}
        </button>
        <button
          onClick={() => {
            handleTouch();
            nextStep();
          }}
          className="px-8 py-4 bg-zinc-800 text-white rounded-full font-bold text-xl hover:bg-zinc-700 disabled:opacity-50 transition-colors"
          disabled={currentStep === MOCK_CIVIC_DATA.length - 1}
        >
          {t("next")}
        </button>
      </div>

      <div className="mt-8 flex flex-col items-center gap-4">
        <button className="bg-red-500 text-white p-6 rounded-full shadow-[0_0_20px_rgba(239,68,68,0.5)] hover:bg-red-600 transition-colors group" aria-label="Microphone for Speech-to-Text">
          <Mic size={32} className="group-hover:scale-110 transition-transform" />
        </button>
        <span className="text-zinc-400 font-medium">Say "Next" or "Details" (Mock feature)</span>
      </div>
    </div>
  );
}
