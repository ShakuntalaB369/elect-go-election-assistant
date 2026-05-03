"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { translations } from "@/utils/translations";

export type Language = "en" | "hi" | "bn" | "te" | "mr" | "ta" | "ur" | "gu" | "kn" | "ml" | "or" | "pa" | "as";

interface AppState {
  language: Language;
  setLanguage: (lang: Language) => void;
  zipCode: string;
  setZipCode: (zip: string) => void;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  t: (key: string) => string;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [zipCode, setZipCode] = useState<string>("");
  const [currentStep, setCurrentStep] = useState<number>(0);

  const t = (key: string) => {
    return translations[language]?.[key] || translations["en"][key] || key;
  };

  return (
    <AppContext.Provider value={{ language, setLanguage, zipCode, setZipCode, currentStep, setCurrentStep, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}
