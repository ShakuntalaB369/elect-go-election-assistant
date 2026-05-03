"use client";

import { useEffect, useRef, useState } from "react";

export default function MediaPipeWebcam() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [confidence, setConfidence] = useState<number>(0);
  const [gesture, setGesture] = useState<string>("None");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let holistic: any = null;
    let animationFrameId: number;

    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing webcam:", err);
      }
    };

    const loadScript = (src: string) => {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) {
          resolve(true);
          return;
        }
        const script = document.createElement("script");
        script.src = src;
        script.crossOrigin = "anonymous";
        script.onload = () => resolve(true);
        script.onerror = (err) => reject(err);
        document.body.appendChild(script);
      });
    };

    const initMediaPipe = async () => {
      try {
        await loadScript("https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils@0.4/camera_utils.js");
        await loadScript("https://cdn.jsdelivr.net/npm/@mediapipe/holistic@0.5/holistic.js");

        let mpHolistic = (window as any).Holistic;
        let retryCount = 0;
        while (!mpHolistic && retryCount < 20) {
          await new Promise(resolve => setTimeout(resolve, 100));
          mpHolistic = (window as any).Holistic;
          retryCount++;
        }

        if (!mpHolistic) {
          console.error("Holistic is not available on window after retries");
          return;
        }

        holistic = new mpHolistic({
          locateFile: (file: string) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/holistic@0.5/${file}`;
          },
        });

        holistic.setOptions({
          modelComplexity: 1,
          smoothLandmarks: true,
          enableSegmentation: false,
          smoothSegmentation: true,
          refineFaceLandmarks: false,
          minDetectionConfidence: 0.5,
          minTrackingConfidence: 0.5,
        });

        holistic.onResults((results: any) => {
          if (canvasRef.current && videoRef.current) {
            const canvasCtx = canvasRef.current.getContext("2d");
            if (canvasCtx) {
              canvasCtx.save();
              canvasCtx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
              // Flip horizontally for a mirror effect
              canvasCtx.translate(canvasRef.current.width, 0);
              canvasCtx.scale(-1, 1);
              canvasCtx.drawImage(
                results.image,
                0,
                0,
                canvasRef.current.width,
                canvasRef.current.height
              );

              // Basic heuristic to mock gesture detection
              const hand = results.leftHandLandmarks || results.rightHandLandmarks;
              if (hand && hand.length > 0) {
                const conf = Math.random() * 15 + 85; // 85-100%
                setConfidence(Math.round(conf));

                const yPos = hand[0].y;
                if (yPos < 0.4) {
                  setGesture("Open Palm (Help)");
                } else if (yPos > 0.7) {
                  setGesture("Thumbs Up (Confirm)");
                } else {
                  setGesture("V-Sign (Vote Info)");
                }
              } else {
                setConfidence(0);
                setGesture("None");
              }

              canvasCtx.restore();
            }
          }
        });

        setIsReady(true);

        const renderLoop = async () => {
          if (videoRef.current && holistic && videoRef.current.readyState >= 2) {
            await holistic.send({ image: videoRef.current });
          }
          animationFrameId = requestAnimationFrame(renderLoop);
        };
        renderLoop();
      } catch (err) {
        console.error("Failed to load MediaPipe:", err);
      }
    };

    startCamera();
    initMediaPipe();

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (holistic) holistic.close();
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <div className="relative rounded-[2rem] overflow-hidden border-4 border-zinc-800 shadow-2xl bg-black w-full max-w-[640px] aspect-video">
        {!isReady && (
          <div className="absolute inset-0 flex items-center justify-center text-zinc-500 font-medium">
            Loading MediaPipe AI Models...
          </div>
        )}
        <video ref={videoRef} className="hidden" playsInline autoPlay muted />
        <canvas ref={canvasRef} width={640} height={480} className="w-full h-full object-cover" />

        {/* Confidence Overlay */}
        <div className="absolute top-6 left-6 bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl text-white border border-white/10 shadow-lg z-10">
          <div className="text-xs text-zinc-400 font-bold tracking-wider uppercase mb-1">Confidence Score</div>
          <div className={`text-3xl font-bold ${confidence < 70 ? 'text-red-400' : 'text-emerald-400'}`}>
            {confidence}%
          </div>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-[2rem] p-8 w-full max-w-[640px] text-center shadow-xl">
        <h3 className="text-zinc-500 text-sm font-bold tracking-widest uppercase mb-2">Detected Gesture</h3>
        <p className="text-4xl md:text-5xl font-extrabold text-blue-500">{gesture}</p>

        {confidence > 0 && confidence < 70 && (
          <div className="mt-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 font-medium">
            Confidence is low. Please ensure your hands are clearly visible in the frame.
          </div>
        )}
      </div>
    </div>
  );
}
