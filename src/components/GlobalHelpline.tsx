"use client";

import { Phone, ShieldAlert, Flame, HeartPulse } from "lucide-react";

export default function GlobalHelpline() {
  return (
    <div className="w-full bg-red-600 text-white text-xs sm:text-sm font-bold py-2 px-4 flex justify-center items-center z-[60] relative shadow-md overflow-x-auto whitespace-nowrap hide-scrollbar">
      <div className="flex gap-4 sm:gap-8 min-w-max px-2">
        <span className="flex items-center gap-1.5 uppercase tracking-wider">
          <ShieldAlert size={14} className="sm:w-4 sm:h-4" />
          <span className="hidden sm:inline">Emergency:</span> 112
        </span>
        <span className="w-px h-4 bg-red-400"></span>
        <span className="flex items-center gap-1.5 uppercase tracking-wider">
          <Phone size={14} className="sm:w-4 sm:h-4" />
          <span className="hidden sm:inline">Police:</span> 100
        </span>
        <span className="w-px h-4 bg-red-400"></span>
        <span className="flex items-center gap-1.5 uppercase tracking-wider">
          <Flame size={14} className="sm:w-4 sm:h-4" />
          <span className="hidden sm:inline">Fire:</span> 101
        </span>
        <span className="w-px h-4 bg-red-400"></span>
        <span className="flex items-center gap-1.5 uppercase tracking-wider">
          <HeartPulse size={14} className="sm:w-4 sm:h-4" />
          <span className="hidden sm:inline">Ambulance:</span> 102
        </span>
      </div>
    </div>
  );
}
