"use client";

import Link from "next/link";
import { Info, Shield, HelpCircle, MapPin } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

export default function Footer() {
  const { t } = useAppContext();

  return (
    <footer className="w-full bg-zinc-950 border-t border-zinc-800 py-12 px-6 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <div className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span className="text-emerald-500">Elect.</span>GO
          </div>
          <p className="text-zinc-500 max-w-sm mb-6">
            Making elections accessible for everyone. A multi-modal hub designed for inclusivity, security, and civic empowerment.
          </p>
          <div className="flex gap-4">
             <div className="p-2 bg-zinc-900 rounded-lg text-zinc-400 hover:text-white transition-colors cursor-pointer">
               <Shield size={20} />
             </div>
             <div className="p-2 bg-zinc-900 rounded-lg text-zinc-400 hover:text-white transition-colors cursor-pointer">
               <HelpCircle size={20} />
             </div>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-white uppercase tracking-widest text-xs">Accessibility</h4>
          <ul className="space-y-3 text-zinc-400 text-sm">
            <li><Link href="/listen" className="hover:text-yellow-400 transition-colors">Audio Roadmap</Link></li>
            <li><Link href="/sign" className="hover:text-blue-400 transition-colors">Sign Language Mode</Link></li>
            <li><Link href="/read" className="hover:text-emerald-400 transition-colors">High Contrast Mode</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-white uppercase tracking-widest text-xs">Resources</h4>
          <ul className="space-y-3 text-zinc-400 text-sm">
            <li><Link href="/schedule" className="hover:text-white transition-colors">Election Schedule</Link></li>
            <li><Link href="/festival" className="hover:text-fuchsia-400 transition-colors">Festival Wall</Link></li>
            <li><a href="#" className="hover:text-white transition-colors">Know Your Candidate</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-zinc-900 flex flex-col md:row justify-between items-center gap-4 text-xs text-zinc-600">
        <div className="flex items-center gap-1">
          <MapPin size={12} />
          <span>Elect.Go election assistant | 2026 Election Commission Hub</span>
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-zinc-400">Privacy Policy</a>
          <a href="#" className="hover:text-zinc-400">Terms of Use</a>
          <a href="#" className="hover:text-zinc-400">Moderation Guidelines</a>
        </div>
      </div>
    </footer>
  );
}
