import Link from "next/link";

export function DualShowcase() {
  return (
    <section className="mx-auto max-w-7xl w-full px-4 md:px-8 py-20 md:py-28 bg-[#f5f6f8]">
      <div className="relative w-full h-[820px] md:h-[670px]">
        {/* Top Left Text Block */}
        <div className="absolute left-0 top-0 md:top-8 w-full max-w-[410px] md:max-w-[380px] z-10">
          <h2 className="text-3xl md:text-4xl font-semibold leading-tight text-slate-900 mb-2">
            Create Realistic<br />Voices in Seconds
          </h2>
          <p className="text-base md:text-lg text-slate-600 mb-4">
            Dynamic voiceovers, our tool is designed to make your projects come to life with ease.
          </p>
          <Link
            href="#start"
            className="inline-flex w-fit items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white shadow transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-lg"
          >
            <span className="text-lg">✦</span>
            Start Generating
          </Link>
        </div>
        {/* Top Right Visual Block */}
        <div className="absolute right-0 top-0 md:top-0 w-[355px] md:w-[400px] h-[265px] md:h-[250px] rounded-3xl overflow-visible z-10">
          <div className="relative h-full">
            {/* Photo/Canvas BG */}
            <img 
              src="/real1.avif"
              alt="Profile in headphones, colored lighting"
              className="object-cover w-full h-full rounded-3xl"
              style={{background: "linear-gradient(140deg,#00f0ff_0%,#7400ff_60%,#ff0066_100%)"}}
            />
            {/* Accent wave top right */}
          
            {/* Small floating card */}
            <div className="absolute left-[-62px] md:left-[-98px] top-[78px] md:top-[174px] w-[204px] md:w-[250px] bg-white shadow-xl rounded-xl flex items-center px-4 py-2 z-20">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 mr-3">
                <WaveformIcon className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-medium text-slate-900">VocalStream_Audio.mp3</span>
                <span className="text-[11px] text-slate-400">Edited 1 hr ago</span>
              </div>
              <span className="ml-auto text-[10px] font-bold uppercase tracking-[0.15em] text-emerald-600">
                Live
              </span>
            </div>
          </div>
        </div>
        {/* Bottom Left Visual Block */}
        <div className="absolute left-0 bottom-0 w-[355px] md:w-[440px] h-[265px] md:h-[294px] rounded-3xl overflow-visible z-10">
          <div className="relative h-full">
            {/* BG image with effect */}
            <img
              src="/real2.avif"
              alt="Conceptual colored photograph"
              className="object-cover w-full h-full rounded-3xl"
              style={{background: "linear-gradient(135deg,#ff0077_0%,#651fff_50%,#00f5ff_100%)"}}
            />
            {/* Accent wave top left */}
         
            {/* Floating card */}
            <div className="absolute left-[80px] md:left-[200px] -top-11 md:top-36 w-[228px] md:w-[284px] bg-white shadow-xl rounded-xl flex items-center px-6 py-4 z-20">
              <Avatar name="Shirley Chisholm" />
              <div className="flex flex-col ml-4 flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-slate-900">Shirley Chisholm</span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-600">Audiobooks</span>
                </div>
                <div className="flex h-8 items-center gap-[2px] mt-1">
                  {Array.from({ length: 18 }).map((_, index) => (
                    <span
                      key={index}
                      className="block w-[2.7px] rounded-full bg-emerald-500"
                      style={{ height: `${9 + ((index * 8) % 20)}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Bottom Right Text Block */}
        <div className="absolute right-0 bottom-0 w-full max-w-[420px] md:max-w-[440px] z-10">
          <h2 className="text-3xl md:text-4xl font-semibold leading-tight text-slate-900 mb-2">
            Human-Like, But<br />Next Level
          </h2>
          <p className="text-base md:text-lg text-slate-600 mb-4">
            Bridging the gap between artificial and authentic, our innovation challenges your perception of reality.
          </p>
          <Link
            href="#start"
            className="inline-flex w-fit items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white shadow transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-lg"
          >
            <span className="text-lg">✦</span>
            Start Generating
          </Link>
        </div>
      </div>
    </section>
  );
}

function WavePattern({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden>
      <defs>
        <pattern
          id="wave"
          x="0"
          y="0"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 10 c5-5 15-5 20 0"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </pattern>
      </defs>
      <rect width="80" height="80" fill="url(#wave)" />
    </svg>
  );
}

function WaveformIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M3 12h2" />
      <path d="M7 8v8" />
      <path d="M11 5v14" />
      <path d="M15 8v8" />
      <path d="M19 12h2" />
    </svg>
  );
}

function Avatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  return (
    <div className="relative flex h-12 w-12 md:h-16 md:w-16 items-center justify-center overflow-hidden rounded-full bg-gradient-to-tr from-amber-400 via-orange-500 to-rose-600 text-sm md:text-base font-semibold uppercase text-white shadow-inner shrink-0">
      {initials}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#ffffff66_0%,transparent_55%)]" />
    </div>
  );
}
