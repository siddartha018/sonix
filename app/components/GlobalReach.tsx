const COUNTRY_BADGES = [
  { flag: "🇮🇳", label: "India" },
  { flag: "🇦🇹", label: "Austria" },
  { flag: "🇧🇷", label: "Brazil" },
  { flag: "🇫🇷", label: "France" },
  { flag: "🇨🇳", label: "China" },
  { flag: "🇪🇬", label: "Egypt" },
  { flag: "🇮🇹", label: "Italy" },
  { flag: "🇯🇵", label: "Japan" },
  { flag: "🇹🇷", label: "Turkey" },
  { flag: "🇬🇧", label: "United Kingdom" },
  { flag: "🇲🇾", label: "Malaysia" },
  { flag: "🇮🇩", label: "Indonesia" },
  { flag: "🇷🇺", label: "Russia" },
];

export function GlobalReach() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-2 -mt-90">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between  ring-1 ring-slate-100 p-6 md:p-12 gap-8 md:gap-0">
        {/* Badge Section */}
        <div className="flex-1 flex items-center justify-center relative">
          {/* Globe Poly-pattern accent in BG */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 opacity-160 md:opacity-80">
            <img
              src="/globe.avif"
              alt=""
              aria-hidden="true"
              className="w-[260px] h-[260px] md:w-[340px] md:h-[340px] object-contain"
              draggable={false}
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3  w-1/2  md:grid-cols-3 place-items-start relative z-10">
            {/* 
              For this layout, badges should be placed specifically to mimic the layout in the image: 
              5 rows, with 3 badges (first 4 rows) and 1 row with only 1 badge centered 
            */}
            <CountryBadge flag="🇮🇳" label="India" />
            <CountryBadge flag="🇦🇹" label="Austria" />
            <CountryBadge flag="🇧🇷" label="Brazil" />
            <CountryBadge flag="🇫🇷" label="France" />
            <CountryBadge flag="🇨🇳" label="China" />
            <CountryBadge flag="🇪🇬" label="Egypt" />
            <CountryBadge flag="🇮🇹" label="Italy" />
            <CountryBadge flag="🇯🇵" label="Japan" />
            <CountryBadge flag="🇹🇷" label="Turkey" />
            <CountryBadge flag="🇬🇧" label="United Kingdom" />
            <CountryBadge flag="🇲🇾" label="Malaysia" />
            <CountryBadge flag="🇮🇩" label="Indonesia" />
            <div className="col-span-2 sm:col-span-3 flex justify-center w-full">
              <CountryBadge flag="🇷🇺" label="Russia" />
            </div>
          </div>
        </div>
        {/* Text/CTA Section */}
        <div className="flex-1 flex flex-col gap-6 md:pl-16 md:max-w-[380px]">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl font-semibold leading-tight text-slate-900">
              See What’s
              <span className="inline-block align-middle ml-2">
                <CircleAccent />
              </span>
              <br />
              Possible Scale
            </h2>
          </div>
          <ul className="space-y-3 text-slate-600 mt-2">
            <ChecklistItem>
              Access 120+ languages and accents
            </ChecklistItem>
            <ChecklistItem>
              Produce authentic, human-like speech
            </ChecklistItem>
            <ChecklistItem>
              High-quality audio output every time
            </ChecklistItem>
          </ul>
          <button className="mt-4 w-fit inline-flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-xl">
            <SparkIcon className="h-4 w-4" />
            Start Generating
          </button>
        </div>
      </div>
    </section>
  );
}

type CountryBadgeProps = {
  flag: string;
  label: string;
};

function CountryBadge({ flag, label }: CountryBadgeProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-700 shadow ring-1 ring-slate-100">
      <span className="text-lg drop-shadow-sm" role="img" aria-label={label}>
        {flag}
      </span>
      {label}
    </span>
  );
}

function ChecklistItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-3 text-base">
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
        <CheckIcon className="h-3 w-3" />
      </span>
      <span>{children}</span>
    </li>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className}>
      <path
        d="m4 8 2.5 2.5L12 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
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

// The 4 dots accent in the header
function CircleAccent() {
  return (
    <span className="inline-flex gap-1 align-middle">
      {Array.from({ length: 4 }).map((_, i) => (
        <span
          key={i}
          className={`inline-block h-4 w-4 rounded-full border-2 ${
            i < 3
              ? "border-emerald-700 bg-emerald-700"
              : "border-emerald-700 bg-white"
          }`}
        />
      ))}
    </span>
  );
}

// The faint globe circles in background of badges
function GlobePattern() {
  return (
    <div className="h-52 w-52 md:h-64 md:w-64 rounded-full border border-dashed border-slate-200">
      <div className="h-full w-full rounded-full border border-slate-200">
        <div className="flex h-full w-full items-center justify-center">
          <div className="h-36 w-36 rounded-full border border-slate-200" />
        </div>
      </div>
    </div>
  );
}
