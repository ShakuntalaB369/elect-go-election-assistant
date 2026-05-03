"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, Camera, Heart, Share2, Shield, Upload } from "lucide-react";

interface Selfie {
  id: string;
  url: string;
  user: string;
  likes: number;
  timestamp: string;
}

export default function FestivalPage() {
  const [selfies, setSelfies] = useState<Selfie[]>([
    { id: "1", url: "/assets/voter_man.png", user: "Gopal Krishna", likes: 124, timestamp: "2m ago" },
    { id: "2", url: "/assets/voter_woman.png", user: "Ananya Sharma", likes: 89, timestamp: "15m ago" },
    { id: "3", url: "/assets/voter_youth.png", user: "Vikram Singh", likes: 56, timestamp: "1h ago" },
  ]);

  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      // Simulate moderation and upload
      setTimeout(() => {
        const newSelfie: Selfie = {
          id: Math.random().toString(36).substr(2, 9),
          url: URL.createObjectURL(file),
          user: "You",
          likes: 0,
          timestamp: "Just now",
        };
        setSelfies([newSelfie, ...selfies]);
        setIsUploading(false);
      }, 2000);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center p-6 md:p-12 text-white bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-fuchsia-900 via-zinc-950 to-black overflow-x-hidden">
      <div className="w-full max-w-6xl flex flex-col items-center">
        <div className="w-full flex justify-start mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors bg-zinc-900/50 p-2 px-4 rounded-xl border border-zinc-700/50">
            <ArrowLeft size={24} />
            <span className="text-xl font-medium">Back to Home</span>
          </Link>
        </div>

        <div className="text-center mb-16 relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-8xl opacity-20 blur-xl pointer-events-none">🎉</div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter italic">
            FESTIVAL OF <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-pink-500">DEMOCRACY</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto font-medium">
            Celebrate your right to vote! Join thousands of others on our digital Selfie Wall and show the world your inked finger.
          </p>
        </div>

        {/* Content Moderation Banner */}
        <div className="w-full bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-4 mb-12 flex items-center justify-center gap-3 text-emerald-400 font-medium text-sm md:text-base backdrop-blur-sm">
          <Shield size={20} />
          <span>Our AI Moderation ensures all posts are safe and election-compliant. No faces or private data are stored permanently.</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 w-full">
          {/* Upload Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-zinc-900/80 backdrop-blur-md border border-zinc-700/50 rounded-[2.5rem] p-8 shadow-2xl text-center flex flex-col items-center gap-6">
              <div className="w-24 h-24 bg-fuchsia-600/20 rounded-full flex items-center justify-center text-fuchsia-500">
                <Camera size={48} />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-2">Post Your Selfie</h2>
                <p className="text-zinc-400 text-sm">Upload a photo showing your inked finger to inspire others!</p>
              </div>
              
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/*"
              />

              <button 
                onClick={handleUploadClick}
                disabled={isUploading}
                className="w-full bg-gradient-to-r from-fuchsia-600 to-pink-600 hover:from-fuchsia-500 hover:to-pink-500 text-white font-bold py-4 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
              >
                {isUploading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/30 border-t-white"></div>
                ) : (
                  <>
                    <Upload size={20} className="group-hover:-translate-y-1 transition-transform" />
                    Upload Photo
                  </>
                )}
              </button>
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Auto-moderated by ElectAI</p>
            </div>
          </div>

          {/* Selfie Wall Grid */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {selfies.map((selfie) => (
              <div key={selfie.id} className="group bg-zinc-900/50 border border-zinc-800/50 rounded-3xl overflow-hidden shadow-xl hover:border-fuchsia-500/50 transition-all hover:scale-[1.02]">
                <div className="aspect-[4/5] relative overflow-hidden">
                  <img 
                    src={selfie.url} 
                    alt={`Selfie by ${selfie.user}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                     <button className="bg-white/10 backdrop-blur-md text-white py-2 rounded-xl flex items-center justify-center gap-2 hover:bg-white/20 transition-colors">
                       <Share2 size={16} /> Share Moment
                     </button>
                  </div>
                </div>
                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-fuchsia-600 to-pink-600 flex items-center justify-center font-bold text-sm">
                      {selfie.user[0]}
                    </div>
                    <div>
                      <p className="font-bold">{selfie.user}</p>
                      <p className="text-xs text-zinc-500">{selfie.timestamp}</p>
                    </div>
                  </div>
                  <button className="flex items-center gap-1.5 text-zinc-400 hover:text-pink-500 transition-colors font-medium">
                    <Heart size={18} />
                    <span>{selfie.likes}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
