const FRAMEWORKS = [
  { img: "/comp1.svg", accent: "from-[#5fd4ff] to-[#1c9bff]" },
  { img: "/comp2.svg", accent: "from-[#96f0c5] to-[#42b883]" },
  { img: "/comp3.svg", accent: "from-[#ff857c] to-[#ff3b24]" },
  { img: "/comp4.svg", accent: "from-[#ffd178] to-[#ff912c]" },
  { img: "/comp5.svg", accent: "from-[#8fb7ff] to-[#5667ff]" },
  { img: "/comp6.svg", accent: "from-[#c5f7a4] to-[#80d742]" },
];

export function Compatibility() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-24">
      <div className="flex flex-col gap-14 rounded-4xl  p-12  ring-1 ring-slate-100">
        <header className="grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:items-center">
          <div className="space-y-6">
           

            <h2 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
              Compatibility With
              <br />
              <span className="inline-block align-middle ml-2">
                <img
                  src="/compheadline.svg"
                  alt=""
                  aria-hidden="true"
                  className="inline-block h-9 w-auto"
                />
              </span>
              Popular Frameworks
            </h2>
          </div>

          <div className="space-y-4 flex flex-row items-center text-slate-600">
            
            <span className="inline-flex">
              <img
                src="/compxx.svg"
                alt="Compatibility Icon"
                className="h-16 w-50"
              />
            </span>
            <span className="text-xs text-slate-600">
              Our tool works seamlessly with popular web frameworks like React,
              Angular, Vue.js, iOS (Swift), and Android (Java/Kotlin).
            </span>
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="relative h-full flex items-center justify-center rounded-3xl ">
            <img
              src="/comphero.png"
              alt="Popular frameworks illustration"
              className="block w-full max-w-xl h-auto object-contain rounded-3xl"
            />
          </div>

          <aside className="flex flex-col gap-8 bg-white rounded-[2.5rem] bg-[#f6f7fb] p-10">
            <div className="space-y-3">
              <h3 className="text-2xl font-semibold text-slate-900">
                Easily incorporate and Integrated
              </h3>
            
            </div>

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
              {FRAMEWORKS.map(({ img, accent }) => (
                <div
                  key={img}
                  className="group flex flex-col items-center gap-3 rounded-2xl b p-5 text-center  transition-transform duration-200 hover:-translate-y-1"
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl`}
                  >
                    <img src={img} alt={img} className="h-8 w-8 text-white" />
                  </div>
                 
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function CheckerboardIcon({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="grid h-full w-full grid-cols-3 grid-rows-3 gap-0.5 rounded-lg bg-emerald-50 p-1">
        {Array.from({ length: 9 }).map((_, index) => (
          <span
            key={index}
            className={`rounded-sm ${index % 2 === 0 ? "bg-emerald-500" : "bg-emerald-200"}`}
          />
        ))}
      </div>
    </div>
  );
}

function HeadsetGlyph() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="h-12 w-12 text-[#f25f73]">
      <path
        d="M32 10C19.85 10 10 19.85 10 32v9c0 2.761 2.239 5 5 5h3c1.105 0 2-.895 2-2V32c0-1.105-.895-2-2-2h-2c.052-8.744 7.204-15.8 15.95-15.8S47.898 21.256 47.95 30h-2c-1.105 0-2 .895-2 2v12c0 1.105.895 2 2 2h3c2.761 0 5-2.239 5-5v-9C54 19.85 44.15 10 32 10Z"
        fill="currentColor"
        opacity="0.7"
      />
      <rect
        x="20"
        y="30"
        width="6"
        height="16"
        rx="3"
        fill="currentColor"
      />
      <rect
        x="38"
        y="30"
        width="6"
        height="16"
        rx="3"
        fill="currentColor"
      />
      <path
        d="M32 46c-1.657 0-3 1.343-3 3v2c0 2.761 2.239 5 5 5h5"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

function ReactIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <circle cx="32" cy="32" r="4" fill="currentColor" />
      <ellipse
        cx="32"
        cy="32"
        rx="20"
        ry="8.5"
        stroke="currentColor"
        strokeWidth="4"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="20"
        ry="8.5"
        stroke="currentColor"
        strokeWidth="4"
        transform="rotate(60 32 32)"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="20"
        ry="8.5"
        stroke="currentColor"
        strokeWidth="4"
        transform="rotate(120 32 32)"
      />
    </svg>
  );
}

function VueIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <path
        d="M6 12h16l10 18 10-18h16L32 56 6 12Z"
        fill="currentColor"
      />
      <path d="M18 12h10l4 7.2L36 12h10L32 38 18 12Z" fill="#1c7c54" />
    </svg>
  );
}

function AngularIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <path d="M32 4 6 14l4 34 22 12 22-12 4-34-26-10Z" fill="currentColor" />
      <path d="M32 20 20 44h6l2.6-6h7l2.4 6h6L32 20Zm1.4 12h-2.8L32 26l1.4 6Z" fill="#ffebe8" />
    </svg>
  );
}

function SwiftIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <rect width="64" height="64" rx="16" fill="currentColor" opacity="0.85" />
      <path
        d="M40 22c-6-4-12-2-12-2s3 5 8 8c-4-1-10-5-14-9 4 6 6 8 6 8s-4-1-8-4c5 8 14 12 21 12-4 4-11 5-18 3 6 6 15 8 22 3 10-6 6-19-5-23Z"
        fill="#fff2d6"
      />
    </svg>
  );
}

function KotlinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <rect width="64" height="64" rx="12" fill="currentColor" opacity="0.9" />
      <path d="M12 52 32 32 52 52H12Z" fill="#ff9cfb" />
      <path d="M12 12h40L12 44V12Z" fill="#ffe066" />
    </svg>
  );
}

function AndroidIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <path
        d="M22 24c0-5.523 4.477-10 10-10s10 4.477 10 10v2h2c2.761 0 5 2.239 5 5v16c0 2.761-2.239 5-5 5h-2v4h-4v-4H26v4h-4v-4h-2c-2.761 0-5-2.239-5-5V31c0-2.761 2.239-5 5-5h2v-2Z"
        fill="currentColor"
      />
      <path d="M26 16l-3-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M38 16l3-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="28" cy="26" r="2" fill="#2b7a0b" />
      <circle cx="36" cy="26" r="2" fill="#2b7a0b" />
    </svg>
  );
}

