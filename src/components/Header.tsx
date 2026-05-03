"use client";

import { useAppContext, Language } from "@/context/AppContext";

const languages: { code: Language; label: string }[] = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "bn", label: "বাংলা" },
  { code: "te", label: "తెలుగు" },
  { code: "mr", label: "मराठी" },
  { code: "ta", label: "தமிழ்" },
  { code: "ur", label: "اردو" },
  { code: "gu", label: "ગુજરાતી" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "ml", label: "മലയാളം" },
  { code: "or", label: "ଓଡ଼ିଆ" },
  { code: "pa", label: "ਪੰਜਾਬੀ" },
  { code: "as", label: "অসমীয়া" },
];

export default function Header() {
  const { language, setLanguage, t } = useAppContext();

  return (
    <header className="w-full p-2 sm:p-4 flex justify-between items-center bg-zinc-950 text-white border-b border-zinc-800 absolute top-0 left-0 z-50">
      <div className="text-base sm:text-xl font-bold px-2 sm:px-4">{t("title")}</div>
      <div className="flex items-center gap-1 sm:gap-2">
        <label htmlFor="language-select" className="sr-only">Select Language</label>
        <select
          id="language-select"
          value={language}
          onChange={(e) => setLanguage(e.target.value as Language)}
          className="bg-zinc-900 border border-zinc-700 text-white text-xs sm:text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-1.5 sm:p-2.5 outline-none cursor-pointer max-w-[100px] sm:max-w-none"
          aria-label="Select Language to change the UI text"
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.label}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
}
