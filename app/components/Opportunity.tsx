import Image from "next/image";

const features = [
  "Export to various file formats",
  "Collaborative editing and sharing",
  "Transcript editor with word-by-word",
  "One-click subtitle & caption generation",
  "Translation and multilingual support",
  "Automated transcription",
];

const waveHeights = [72, 110, 140, 94, 132, 102, 86, 126, 138, 100, 78, 120, 108, 142, 90, 128];

export default function Opportunity() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f5f6f8] px-0 py-14 sm:py-20 lg:py-24">
      {/* Decorative Waves */}
      <div className="pointer-events-none absolute bottom-0 ml-30 hidden translate-y-1/2 sm:block">
        <WaveGroup />
      </div>
      {/* <div className="pointer-events-none absolute bottom-0 right-6 hidden translate-y-1/2 sm:block">
        <WaveGroup mirrored />
      </div> */}

      {/* Main Card */}
      <div className="relative mx-auto max-w-7xl rounded-[28px] bg-white/95 shadow-[0_35px_100px_-45px_rgba(15,95,80,0.5)] ring-1 ring-emerald-900/10 backdrop-blur-sm px-4 py-6 lg:pt-10 flex flex-col min-h-[440px] md:min-h-[370px] lg:min-h-[340px]">
        {/* Image at top-right, text content left */}
        <div className="relative flex flex-col lg:flex-row">
          {/* Text section */}
          <div className="pt-2 pr-0 lg:pt-4 lg:pl-8 lg:pr-0 flex-1 min-w-0 lg:max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-semibold leading-tight text-slate-900 mb-2">
              Turn Every Word Into Opportunity
            </h2>
            <p className="text-base sm:text-lg text-slate-600 mb-4 max-w-xl">
              Effortlessly transcribe, translate, and subtitle your audio and video files in over 40 languages with Sonix.
            </p>
          </div>

          {/* Image absolutely positioned at top right */}
          <div className="relative w-full lg:w-[320px] xl:w-[360px] flex-shrink-0">
            <div className="absolute -right-50 -top-32  z-10 flex justify-end w-[200px] h-[240px] sm:w-[290px] sm:h-[300px] lg:w-full lg:h-[345px] items-start">
              {/* Green shapes behind image */}
           
              {/* Foreground image */}
              <div className="relative z-10">
                <Image
                  src="/oppgirl.avif"
                  alt="Creative professional working on a laptop"
                  width={260}
                  height={320}
                  className="   w-[180px] h-[207px] sm:w-[260px] sm:h-[286px] lg:w-[320px] lg:h-[345px]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Tick Features Bar - spans full width below content */}
        <ul className="relative z-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-2 gap-x-10 mt-7 px-2 pb-1 sm:px-5 sm:pb-2 lg:px-8 lg:mt-9 border-t border-emerald-100 pt-6">
          {features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-3 text-[15px] font-medium text-slate-700"
            >
              <CheckIcon className="h-6 w-6 flex-shrink-0" />
              <span className="">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function WaveGroup({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <img
      src="/oppwave.svg"
      alt="Decorative waveform"
      aria-hidden="true"
      className={mirrored ? "rotate-180" : ""}
    />
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <img
      src="/tick.svg"
      alt="Check"
      aria-hidden="true"
      className={className}
    />
  );
}
