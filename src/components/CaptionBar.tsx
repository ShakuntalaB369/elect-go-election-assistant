"use client";

export default function CaptionBar({ text }: { text: string }) {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-black/90 backdrop-blur-xl border-t-4 border-emerald-500 p-6 z-50 flex flex-col items-center">
      <span className="text-zinc-500 font-bold uppercase tracking-widest text-xs mb-2">Real-Time Visual Caption</span>
      <p className="text-white text-2xl md:text-3xl font-bold text-center max-w-5xl tracking-wide leading-tight" aria-live="polite">
        {text}
      </p>
    </div>
  );
}
