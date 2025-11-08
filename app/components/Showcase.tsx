import Link from "next/link";

const SHOWCASE_ITEMS = [
  {
    title: "Rapid Content Creation",
    description: "Start Now",
    background:
      "linear-gradient(150deg, #fe8157 0%, #ef3d6f 45%, #d20f7a 80%)",
  },
  {
    title: "Video Voiceovers Instantly",
    description: "Start Now",
    background:
      "linear-gradient(140deg, #35b2ff 0%, #147dff 45%, #0640ff 85%)",
  },
  {
    title: "Captivating Audiobooks",
    description: "Start Now",
    background:
      "linear-gradient(145deg, #ffa94d 0%, #f76707 45%, #f0932b 80%)",
  },
  {
    title: "Compelling Dialogues Scene",
    description: "Start Now",
    background:
      "linear-gradient(145deg, #2f3542 0%, #485460 55%, #2d3436 100%)",
  },
];

export function Showcase() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20">
      <div className="flex flex-col gap-12 rounded-4xl bg-white p-12 shadow-2xl ring-1 ring-slate-100">
        <header className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl space-y-6">
            <div className="inline-flex items-center gap-3 text-emerald-600">
              <SwirlIcon className="h-8 w-16 text-emerald-700" />
              <span className="text-sm font-semibold uppercase tracking-[0.4em]">
                Sonix Studio
              </span>
            </div>
            <h2 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
              Engaging Narration
              <br />
              With AI Voice
            </h2>
          </div>

          <div className="max-w-md space-y-4 text-slate-600">
            <div className="inline-flex gap-2 text-orange-500">
              <DotIcon />
              <DotIcon />
              <DotIcon />
            </div>
            <p>
              Seamlessly integrate cutting-edge voice AI technology to enhance
              your projects with narration that feels authentic and alive.
            </p>
          </div>
        </header>

        <div className="grid gap-8 md:grid-cols-4">
          {SHOWCASE_ITEMS.map((item) => (
            <article
              key={item.title}
              className="flex h-full flex-col rounded-3xl bg-slate-100 p-3 shadow-lg"
            >
              <div
                className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl"
                style={{ backgroundImage: item.background }}
                aria-hidden
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#ffffff80_0%,transparent_60%)]" />
              </div>

              <div className="mt-6 flex flex-1 flex-col justify-between gap-6 px-2 pb-2">
                <h3 className="text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>

                <Link
                  href="#start"
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-[#e9f7f1] px-4 py-2 text-sm font-semibold text-emerald-700 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#d7f0e7]"
                >
                  <span className="text-xl">»</span>
                  {item.description}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SwirlIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 88 24" fill="none" className={className}>
      <path
        d="M6 12c0-3.314 2.015-6 4.5-6S15 8.686 15 12s-2.015 6-4.5 6S6 15.314 6 12Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 12c0-3.314 2.015-6 4.5-6S33 8.686 33 12s-2.015 6-4.5 6S24 15.314 24 12Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M42 12c0-3.314 2.015-6 4.5-6S51 8.686 51 12s-2.015 6-4.5 6S42 15.314 42 12Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M60 12c0-3.314 2.015-6 4.5-6S69 8.686 69 12s-2.015 6-4.5 6S60 15.314 60 12Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DotIcon() {
  return (
    <span className="inline-flex h-3 w-3 items-center justify-center">
      <span className="h-2 w-2 rounded-full bg-current" />
    </span>
  );
}

