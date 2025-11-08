const STAT_ITEMS = [
  {
    title: "500,000+ Voices",
    description: "Trusted by thousands for AI voice.",
    content: <AvatarGroup />,
  },
  {
    title: "40+ Languages",
    description: "Easily create fluent voiceovers fast.",
    content: <FlagRow />,
  },
  {
    title: "4.7/5",
    description: "Trusted by top creators and marketers.",
    content: <StoreBadges />,
  },
];

const LOGO_ITEMS = [
  "/logo1.svg",
  "/logo2.svg",
  "/logo3.svg",
  "/logo4.svg",
  "/logo5.svg",
];

export function Stats() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16">
      <div className=" p-10 ring-1 ring-slate-100">
        <div className="grid gap-10 md:grid-cols-3 md:divide-x md:divide-slate-200">
          {STAT_ITEMS.map((item, index) => (
            <div
              key={item.title + index}
              className="flex flex-col gap-4 md:px-8"
            >
              <h3 className="text-2xl font-semibold text-emerald-700">
                {item.title}
              </h3>
              <div className="flex items-center gap-3 text-slate-600">
                {item.content}
              </div>
              <p className="text-sm text-slate-500">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-slate-100 pt-8">
          {LOGO_ITEMS.map((logo, index) => (
            <img
              key={`${logo}-${index}`}
              src={logo}
              alt={logo}
              className="w-34 h-10"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function AvatarGroup() {
  const avatars = [
    { name: "Kai", image: "/p1.avif" },
    { name: "Mia", image: "/p2.avif" },
    { name: "Ezra", image: "/p3.avif" },
    { name: "Rae", image: "/p4.avif" },
    { name: "Leo", image: "/p5.avif" },
  ];

  return (
    <div className="flex items-center -space-x-3">
      {avatars.map((avatar) => (
        <div
          key={avatar.name}
          className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-xs font-semibold text-white shadow-md"
          aria-label={avatar.name}
        >
          <img src={avatar.image} alt={avatar.name} className="w-10 h-10 rounded-full" />
        </div>
      ))}
    </div>
  );
}

function FlagRow() {
  const flags = [
    { src: "/usa.png", alt: "United States" },
    { src: "/nz.png", alt: "New Zealand" },
    { src: "/spain.avif", alt: "Spain" },
    { src: "/turkey.avif", alt: "Turkey" },
  ];

  return (
    <div className="flex items-center gap-3 text-2xl" aria-hidden>
      {flags.map((flag, index) => (
        <span key={`${flag}-${index}`} className="drop-shadow-sm">
          <img src={flag.src} alt={flag.alt} className="w-10 h-10 " />
        </span>
      ))}
    </div>
  );
}

function StoreBadges() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white">
        <img src="/appstore.svg" alt="App Store" className="h-10 w-19" />

      </span>
      <span className="flex items-center gap-2  px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white">
        <img src="/playstore.svg" alt="Google Play" className="h-10 w-19" />
      </span>
    </div>
  );
}

function Badge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center justify-center rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white">
      {label}
    </span>
  );
}

