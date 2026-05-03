import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Elect.Go election assistant",
  description: "An accessible election assistant for all voters",
};

import { AppProvider } from "@/context/AppContext";
import Header from "@/components/Header";
import GlobalHelpline from "@/components/GlobalHelpline";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative pt-[104px] bg-zinc-950">
        <AppProvider>
          <div className="fixed top-0 left-0 w-full z-50">
            <GlobalHelpline />
            <div className="relative h-[72px]">
              <Header />
            </div>
          </div>
          <div className="flex-grow">
            {children}
          </div>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
