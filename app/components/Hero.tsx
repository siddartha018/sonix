import Link from "next/link";
import type { ReactNode } from "react";

const WAVE_BAR_COUNT = 36;

export function Hero() {
  return (
    <section className="mx-auto flex w-full max-w-6xl  flex-col items-start gap-16 px-6 py-16 md:flex-row md:items-center md:justify-between">
      <div className="max-w-xl space-y-8">
        <p className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          SONIX AI STUDIO
        </p>

        <h1 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
          Break the Silence,
          <br />
          Instant Voice, Instant Impact{" "}
          <img
            src="/herox.svg"
            alt="Hero X Accent"
            className="inline-block ml-2 h-7 w-auto align-middle"
            draggable={false}
          />
        </h1>

        <p className="text-lg text-slate-600">
          Harness advanced AI to generate natural voiceovers in minutes. Upload
          your script and Sonix delivers production-ready narration for podcasts,
          videos, and more.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="#start"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-xl"
          >
            <img
              src="/star.svg"
              alt=""
              className="h-5 w-5"
              aria-hidden="true"
              draggable={false}
            />
            Start Generating
          </Link>

          <Link
            href="#tutorial"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-emerald-700 shadow-md ring-1 ring-slate-200 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            <img
              src="/vidstar.svg"
              alt=""
              className="h-4 w-4"
              aria-hidden="true"
              draggable={false}
            />
            Quick Tutorial
          </Link>
        </div>
      </div>

      <div className=" relative w-full max-w-md  ring-1 ring-slate-100">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
          <Chip icon={<span className="h-2 w-2 rounded-full bg-emerald-500" />}>
            SONIX
          </Chip>
          <Chip>3</Chip>
          <span className="text-orange-500">Generating Voice</span>
        </div>

        <div className="mt-6 space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
            SonixDemo_pt1.wav
          </h2>

          <div className="flex items-center gap-3 text-sm font-medium text-slate-500">
            <ClockIcon className="h-4 w-4 text-orange-500" />
            <span>2h 34m 12s</span>
          </div>

          <div className="relative mt-8 flex items-center justify-center w-full">
            {/* Static wave background */}
            <svg
              width="360"
              height="60"
              viewBox="0 0 360 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="block w-full max-w-lg"
              style={{ minHeight: 60, minWidth: 320 }}
            >
              {[
                12, 10, 14, 10, 16, 11, 18, 8, 16, 12, 14, 22, 8, 10, 17, 11, 15, 14, 19, 8, 22, 12, 28, 7,
                16, 22, 34, 11, 16, 9, 18, 11, 16, 15, 13, 14, 10, 20, 8, 21, 10, 13, 12, 18
              ].map((h, i, arr) => (
                <rect
                  key={i}
                  x={10 + i * 7}
                  y={30 - h / 2}
                  width="3"
                  height={h}
                  rx="1.5"
                  fill="#16a34a"
                  opacity="0.85"
                />
              ))}
            </svg>

            {/* Animated vertical line with dots, one from left, one from right */}
            <span
              className="absolute top-0 left-0 h-full flex items-center"
              style={{
                animation: "move-vertical-line-dot 2.8s linear infinite",
                width: "16px",
                pointerEvents: "none",
              }}
            >
              <svg
                width="12"
                height="90"
                viewBox="0 0 12 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ display: "block" }}
              >
                {/* Top dot */}
                <circle cx="6" cy="6" r="6" fill="#16a34a" />
                {/* Vertical line */}
                <rect x="4" y="6" width="4" height="48" rx="2" fill="#16a34a" />
                {/* Bottom dot */}
                <circle cx="6" cy="54" r="6" fill="#16a34a" />
              </svg>
            </span>
            {/* CSS for animation */}
            <style>{`
              @keyframes move-vertical-line-dot {
                0% { left: 10px; }
                100% { left: calc(100% - 36px); }
              }
            `}</style>
          

            {/* CSS for animation */}
            <style>{`
              @keyframes move-wave-dot-left {
                0% { left: 10px; }
                100% { left: calc(100% - 35px); }
              }
              @keyframes move-wave-dot-right {
                0% { left: calc(100% - 35px); }
                100% { left: 10px; }
              }
            `}</style>
          </div>

          {/* VerticalWaveDot component */}
          {/*
            This component draws the vertical line with the two dots, sized to match your image.
            Place this somewhere above or below in your file:
            function VerticalWaveDot() {
              return (
                <svg width="13" height="52" viewBox="0 0 13 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="6.5" cy="6.5" r="6.5" fill="#16a34a" />
                  <rect x="4.5" y="6.5" width="4" height="39" rx="2" fill="#16a34a" />
                  <circle cx="6.5" cy="45.5" r="6.5" fill="#16a34a" />
                </svg>
              );
            }
          */}

          <div className="mt-8 flex items-center gap-2">
            <div className="h-2 w-32 rounded-full bg-emerald-600" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
              Live mixdown
            </span>
          </div>

          <p className="text-sm text-slate-500">
            Use advanced AI to auto-generate 2,000+ word articles.
          </p>
        </div>
      </div>
    </section>
  );
}

function Chip({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold tracking-[0.3em] text-slate-600">
      {icon}
      {children}
    </span>
  );
}

function SparkIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2a1 1 0 0 1 .95.68l1.03 3.09a2 2 0 0 0 1.25 1.26l3.09 1.04a1 1 0 0 1 0 1.9l-3.09 1.04a2 2 0 0 0-1.25 1.26l-1.03 3.09a1 1 0 0 1-1.9 0l-1.03-3.09a2 2 0 0 0-1.25-1.26L7.9 10.97a1 1 0 0 1 0-1.9l3.09-1.04a2 2 0 0 0 1.25-1.26L11.05 2.7A1 1 0 0 1 12 2Z" />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 1.5" />
    </svg>
  );
}

