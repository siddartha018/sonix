import Image from "next/image";

type PersonCard = {
  alt: string;
  image: string;
  gradient: string;
  offset?: string;
  emphasis?: boolean;
};

// Note: The PEOPLE order must match the horizontal arrangement of the image.
// The lowest card (middle) must be in the center, so the "emphasis: true" card goes third.
const PEOPLE: PersonCard[] = [
  {
    alt: "Smiling man with glasses wearing an amber sweater",
    image:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=600&q=80",
    gradient: "from-[#6a2c76]/70 to-[#c46533]/60",
    offset: "md:-translate-y-6",
  },
  {
    alt: "Young woman with wavy hair and glasses in a yellow jacket",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
    gradient: "from-[#1f2f2f]/70 to-[#f0a202]/60",
    offset: "md:-translate-y-3",
  },
  {
    alt: "Person with short colorful hair smiling",
    image:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=600&q=80",
    gradient: "from-[#232f3e]/70 to-[#ff5f6d]/60",
    emphasis: true,
    // No offset or bring lower!
    offset: "md:translate-y-8",
  },
  {
    alt: "Smiling woman with long curly hair in a pink top",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    gradient: "from-[#3a1c71]/70 to-[#f5af19]/60",
    offset: "md:-translate-y-3",
  },
  {
    alt: "Professional woman smiling with short natural hair",
    image:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=600&q=80",
    gradient: "from-[#1f4037]/70 to-[#99f2c8]/60",
    offset: "md:-translate-y-6",
  },
];

export function DialogConnects() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-24">
      <div className="flex flex-col items-center gap-12 text-center">
        <header className="space-y-6">
          <div className="flex items-center justify-center gap-8 text-4xl font-semibold text-slate-900">
          
            <h2 className="text-3xl sm:text-4xl md:text-5xl">
              Dialog Connects Every Word
            </h2>
         
          </div>
          <p className="text-base text-slate-600 sm:text-lg flex items-center justify-center gap-4">
            <span className="text-emerald-500  text-3xl sm:text-4xl md:text-5xl leading-none select-none">X</span>
            <span>
              We are the world&apos;s first emotive, contextual AI voice model for conversations.
            </span>
            <span className="text-orange-500  text-3xl sm:text-4xl md:text-5xl leading-none select-none">X</span>
          </p>

      
        </header>

        {/* Use flex-nowrap on desktop to force horizontal layout, align to baseline so the middle card is lowest */}
        <div className="flex w-full flex-wrap md:flex-nowrap items-end justify-center gap-6">
          {PEOPLE.map((person, i) => (
            <PortraitCard key={person.image} {...person} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PortraitCard({
  alt,
  image,
  gradient,
  offset,
  emphasis,
}: PersonCard) {
  const cardWidth = emphasis
    ? "w-[180px] sm:w-[200px] md:w-[220px]"
    : "w-[150px] sm:w-[170px] md:w-[190px]";

  return (
    <figure
      className={[
        "relative overflow-hiddenp-2 shadow-xl ring-1 ring-slate-100 transition-transform duration-300 hover:-translate-y-2",
        cardWidth,
        offset ?? "",
        // No transform for "emphasis", keep lowest in flex row
        // emphasis ? "" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-[12px]">
        <div className={`absolute`} aria-hidden />
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 768px) 40vw, 220px"
          className="relative z-10 object-cover"
          priority={emphasis}
        />
      </div>
    </figure>
  );
}
