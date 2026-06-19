"use client";

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-fuchsia-500/20 rounded-full blur-3xl animate-pulse" style={{ animation: "float 6s ease-in-out infinite" }} />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animation: "float 8s ease-in-out infinite 1s" }} />
      <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" style={{ animation: "float 10s ease-in-out infinite 2s" }} />

      {/* Grid lines effect */}
      <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(255,0,255,.05)_25%,rgba(255,0,255,.05)_26%,transparent_27%,transparent_74%,rgba(255,0,255,.05)_75%,rgba(255,0,255,.05)_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,rgba(255,0,255,.05)_25%,rgba(255,0,255,.05)_26%,transparent_27%,transparent_74%,rgba(255,0,255,.05)_75%,rgba(255,0,255,.05)_76%,transparent_77%,transparent)] bg-[50px_50px] opacity-20" />
    </div>
  );
}
