"use client";

import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";

// Mock Election Schedule Data for Indian States
const SCHEDULE_DATA = [
  { state: "Maharashtra", type: "Assembly Election", date: "Oct 15, 2026", status: "Upcoming" },
  { state: "Delhi", type: "Municipal Election", date: "Nov 02, 2026", status: "Upcoming" },
  { state: "West Bengal", type: "Assembly Election", date: "May 10, 2026", status: "Completed" },
  { state: "Karnataka", type: "By-Election", date: "Dec 05, 2026", status: "Upcoming" },
  { state: "Tamil Nadu", type: "Local Body", date: "Jan 20, 2027", status: "Upcoming" },
  { state: "Uttar Pradesh", type: "Assembly Election", date: "Feb 14, 2027", status: "Upcoming" },
  { state: "Gujarat", type: "Municipal Election", date: "Mar 10, 2027", status: "Upcoming" },
];

import { useAppContext } from "@/context/AppContext";

export default function SchedulePage() {
  const { zipCode } = useAppContext();
  
  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-800 via-zinc-950 to-black p-6 md:p-12 text-white flex flex-col items-center">
      <div className="w-full max-w-5xl flex flex-col items-center pt-16">

        <div className="w-full flex justify-start mb-12">
          <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors bg-zinc-900/50 p-3 rounded-xl border border-zinc-700/50">
            <ArrowLeft size={24} />
            <span className="text-xl font-medium">Back to Home</span>
          </Link>
        </div>

        <div className="w-full text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-emerald-500/20 text-emerald-400 rounded-full mb-6">
            <Calendar size={48} />
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200 tracking-tight">
            Election Schedule
          </h1>
          <p className="text-xl text-zinc-400 font-medium max-w-2xl mx-auto">
            Find the upcoming election dates for your state or city.
          </p>
          
          {zipCode && (
            <div className="mt-8 p-6 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-700">
              <p className="text-emerald-400 font-bold mb-2 uppercase tracking-widest text-xs">Recommended Booth for Zip: {zipCode}</p>
              <h3 className="text-2xl font-bold text-white mb-1">Community Center, Sector 4</h3>
              <p className="text-zinc-400">Walking distance from your location. Please carry your Voter ID.</p>
            </div>
          )}
        </div>

        <div className="w-full bg-zinc-900/50 backdrop-blur-md border border-zinc-700/50 rounded-3xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-800/80 text-zinc-300 uppercase text-sm tracking-wider">
                  <th className="p-6 font-bold border-b border-zinc-700">State / Region</th>
                  <th className="p-6 font-bold border-b border-zinc-700">Election Type</th>
                  <th className="p-6 font-bold border-b border-zinc-700">Date</th>
                  <th className="p-6 font-bold border-b border-zinc-700">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {SCHEDULE_DATA.map((item, index) => (
                  <tr key={index} className="hover:bg-zinc-800/30 transition-colors">
                    <td className="p-6 font-medium text-lg">{item.state}</td>
                    <td className="p-6 text-zinc-400">{item.type}</td>
                    <td className="p-6 font-bold text-emerald-400">{item.date}</td>
                    <td className="p-6">
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${item.status === 'Upcoming' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-zinc-700 text-zinc-400'
                        }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </main>
  );
}
