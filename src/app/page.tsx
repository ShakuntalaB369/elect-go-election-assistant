"use client";

import VoterScene from "@/components/VoterScene";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";
import { useRouter } from "next/navigation";

export default function Home() {
  const { t, zipCode, setZipCode } = useAppContext();
  const router = useRouter();

  const handleSearch = () => {
    if (zipCode.trim()) {
      // For the demo, any search redirects to the schedule page
      router.push("/schedule");
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center p-4 sm:p-6 md:p-12 pb-24 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-800 via-zinc-950 to-black pt-20 sm:pt-24">
      <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 mb-6 sm:mb-8 text-center tracking-tight leading-tight mt-4 sm:mt-8 px-2">
        {t("question")}
      </h1>

      {/* Location Search Bar */}
      <div className="w-full max-w-2xl mb-6 sm:mb-8 flex items-center bg-zinc-900/80 backdrop-blur-md border border-zinc-700/50 rounded-full overflow-hidden shadow-2xl focus-within:border-emerald-500 transition-colors">
        <div className="px-4 sm:px-6 text-zinc-400">
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <input
          type="text"
          value={zipCode}
          onChange={(e) => setZipCode(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder={t("location_placeholder")}
          className="w-full bg-transparent text-white placeholder-zinc-500 py-3 sm:py-4 outline-none text-sm sm:text-lg"
          aria-label={t("location_placeholder")}
        />
        <button 
          onClick={handleSearch}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 sm:py-4 px-4 sm:px-8 transition-colors h-full text-sm sm:text-base"
        >
          {t("search")}
        </button>
      </div>

      <div className="w-full max-w-2xl flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mb-10 sm:mb-12">
        <Link href="/schedule" className="px-6 sm:px-8 py-3 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white rounded-full font-semibold border border-zinc-700 transition-all shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base">
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
          {t("schedule_button")}
        </Link>
        <Link href="/festival" className="px-6 sm:px-8 py-3 bg-fuchsia-600/80 hover:bg-fuchsia-500 text-white rounded-full font-semibold border border-fuchsia-500/50 transition-all shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base">
          <span className="text-lg">🎉</span> Festival of Democracy
        </Link>
      </div>

      {/* 3D Animation */}
      <div className="w-full max-w-4xl h-48 sm:h-64 md:h-96 border border-zinc-800/50 rounded-2xl sm:rounded-[2rem] flex flex-col items-center justify-center mb-12 sm:mb-16 bg-zinc-900/30 backdrop-blur-xl overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)] relative">
        <VoterScene />
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 w-full max-w-6xl">
        <Link href="/listen" aria-label="Click to enable voice guidance and screen reading for blind or low-vision users" className="bg-yellow-400 text-black py-8 sm:py-12 px-4 sm:px-6 rounded-2xl sm:rounded-[2rem] font-bold shadow-xl hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 ease-out focus:ring-4 focus:ring-yellow-400 focus:ring-offset-4 focus:ring-offset-zinc-950 focus:outline-none flex flex-col items-center justify-center gap-2 sm:gap-4 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
          <span className="relative z-10 text-xl sm:text-3xl lg:text-4xl">{t("i_want_to")}</span>
          <span className="text-4xl sm:text-5xl lg:text-6xl relative z-10">{t("listen")}</span>
        </Link>
        <Link href="/sign" aria-label="Click to enable camera tracking for sign language interaction for non-verbal or hearing impaired users" className="bg-blue-600 text-white py-8 sm:py-12 px-4 sm:px-6 rounded-2xl sm:rounded-[2rem] font-bold shadow-xl hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 ease-out focus:ring-4 focus:ring-blue-600 focus:ring-offset-4 focus:ring-offset-zinc-950 focus:outline-none flex flex-col items-center justify-center gap-2 sm:gap-4 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          <span className="relative z-10 text-xl sm:text-3xl lg:text-4xl">{t("i_want_to")}</span>
          <span className="text-4xl sm:text-5xl lg:text-6xl relative z-10">{t("sign")}</span>
        </Link>
        <Link href="/read" aria-label="Click to enable high-contrast visual reading mode with keyboard navigation" className="bg-emerald-500 text-white py-8 sm:py-12 px-4 sm:px-6 rounded-2xl sm:rounded-[2rem] font-bold shadow-xl hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 ease-out focus:ring-4 focus:ring-emerald-500 focus:ring-offset-4 focus:ring-offset-zinc-950 focus:outline-none flex flex-col items-center justify-center gap-2 sm:gap-4 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          <span className="relative z-10 text-xl sm:text-3xl lg:text-4xl">{t("i_want_to")}</span>
          <span className="text-4xl sm:text-5xl lg:text-6xl relative z-10">{t("read")}</span>
        </Link>
      </div>
    </main>
  );
}
