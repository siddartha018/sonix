import Image from "next/image";

const narrationCards = [
  {
    id: 1,
    title: "Rapid Content Creation",
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=800&q=80",
    alt: "Two men at a table with a microphone",
  },
  {
    id: 2,
    title: "Video Voiceovers Instantly",
    image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=800&q=80",
    alt: "Man with headphones and microphone",
  },
  {
    id: 3,
    title: "Captivating Audiobooks",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=800&q=80",
    alt: "Bookshelf with colorful books",
  },
  {
    id: 4,
    title: "Compelling Dialogues Scene",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
    alt: "Three people in a dramatic scene",
  },
];

// For the green "infinity / O" symbol between the heading lines
function InfinityAccent() {
  return (
    <svg
      width="105"
      height="34"
      viewBox="0 0 105 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="inline-block align-middle mb-2 ml-3"
      aria-hidden="true"
      style={{ height: "34px", width: "auto" }}
    >
      <ellipse cx="19" cy="17" rx="17" ry="13" stroke="#35B480" strokeWidth="3"></ellipse>
      <ellipse cx="44" cy="17" rx="17" ry="13" stroke="#35B480" strokeWidth="3"></ellipse>
      <ellipse cx="69" cy="17" rx="17" ry="13" stroke="#35B480" strokeWidth="3"></ellipse>
      <ellipse cx="94" cy="17" rx="9" ry="7" stroke="#35B480" strokeWidth="3"></ellipse>
    </svg>
  );
}

export default function Narration() {
  return (
    <section className="bg-[#F5F5F5] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Top Section - Heading and Description layout */}
        <div className="flex flex-col md:flex-row gap-8 mb-12 items-start">
          {/* Left Side - Headings and Accent */}
          <div className="w-full md:w-1/2 flex flex-col gap-4">
            <h1 className="text-3xl sm:text-5xl md:text-4xl lg:text-5xl font-bold text-[#222] leading-tight flex flex-wrap items-center gap-y-2">
              Engaging Narration
             
              <br className="hidden md:block" />
             
              <span className="block mt-2 md:mt-0"> <span>
                <InfinityAccent />
              </span>With AI Voice</span>
            </h1>
          </div>
          {/* Right Side - Orange dots and description */}
          <div className="w-full md:w-1/2 flex gap-5 items-start">
            {/* Dots */}
            <div className="flex flex-col pt-2 items-center gap-3 min-w-[36px]">
              <div className="flex gap-2">
                <div className="w-2.5 h-2.5 bg-orange-500 rounded-full" />
                <div className="w-2.5 h-2.5 bg-orange-500 rounded-full" />
                <div className="w-2.5 h-2.5 bg-orange-500 rounded-full" />
              </div>
              <div className="w-2.5 h-2.5 bg-orange-500 rounded-full" />
            </div>
            {/* Description */}
            <div>
              <p className="text-sm md:text-base text-[#222] leading-relaxed max-w-xs mt-1">
                Seamlessly integrate cutting-edge voice AI technology <br className="hidden md:block"/>to enhance your projects with narration that feels as&nbsp;authentic and alive.
              </p>
            </div>
          </div>
        </div>
        {/* Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {narrationCards.map((card) => (
            <div
              key={card.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              {/* Image */}
              <div className="relative w-full aspect-[6/5] bg-slate-100 overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  priority={card.id === 1}
                />
              </div>
              {/* Content */}
              <div className="px-5 pt-5 pb-6 flex flex-col flex-grow">
                <h3 className="text-base font-bold text-[#222] mb-6">{card.title}</h3>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#F5F5F5] hover:bg-[#ececec] rounded-full text-[#222] font-medium text-xs transition-colors w-fit border border-[#E2E2E2]">
                  <span className="text-base">&#62;&#62;</span>
                  <span>Start Now</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
