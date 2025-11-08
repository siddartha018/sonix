const TESTIMONIALS = [
  {
    quote:
      "Sonix makes my videos sound amazingly real, so much so that my viewers are always surprised it’s AI",
    name: "Amanda S",
    role: "Content Creator",
    avatar:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=facearea&w=128&h=128&q=80",
  },
  {
    quote:
      "No more awkward robot voices! Sonix sounds natural and keeps my listeners interested",
    name: "Jasmine R",
    role: "Blogger",
    avatar:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&w=128&h=128&q=80",
  },
  {
    quote:
      "I create voiceovers in different languages in minutes, and my training videos are so much better",
    name: "Clara T",
    role: "Marketing Manager",
    avatar:
      "https://images.unsplash.com/photo-1544723795-43253798b6d7?auto=format&fit=facearea&w=128&h=128&q=80",
  },
  {
    quote:
      "Sonix gave my project a professional voice in seconds. It’s like having a voice actor on call",
    name: "Budi S",
    role: "App Developer",
    avatar:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=facearea&w=128&h=128&q=80",
  },
  {
    quote:
      "My clients absolutely love the quality of the audio. Sonix always makes me look really good every time",
    name: "Sari F",
    role: "Freelance Producer",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=facearea&w=128&h=128&q=80",
  },
  {
    quote:
      "I never thought AI voices could sound this real. Sonix helps me create content faster than ever",
    name: "Lina M",
    role: "Social Media Manager",
    avatar:
      "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=facearea&w=128&h=128&q=80",
  },
];

export function Testimonials() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16">
      <div className="w-full rounded-4xl bg-[#f7f7f7] p-0 md:p-0">
        <div className="flex flex-col gap-8 lg:flex-row justify-between items-start">
          <div className="max-w-2xl pr-0 md:pr-8 pt-8 pl-8">
            <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 mb-2 leading-snug">
              Real Stories from Satisfied Professionals
            </h2>
            <p className="text-base text-[#6e6e6e]">
              See how Sonix is transforming the way professionals work, learn, and grow.
            </p>
          </div>
          <aside className="flex flex-col items-start gap-2 px-8 pt-6 md:pt-8 pb-2 md:pb-6">
            <div className="flex items-center gap-1 mb-1" aria-hidden>
              {Array.from({ length: 5 }).map((_, index) => (
                <StarIcon key={index} />
              ))}
            </div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#07513c]">
              98% of users would recommend Sonix to a colleague
            </p>
          </aside>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-4 pb-8 px-8 -ml-1">
          {TESTIMONIALS.map((testimonial, idx) => (
            <article
              key={testimonial.name}
              className="flex flex-col justify-between rounded-2xl bg-white border border-[#eaebed] shadow-sm p-5 min-h-[180px]"
              style={{
                boxShadow:
                  "0px 0.6px 1.5px rgba(60, 60, 60, 0.03), 0px 1px 2.5px rgba(60,60,60,0.04)",
              }}
            >
              <p className="text-base text-slate-900 font-normal leading-relaxed mb-6">
                “{testimonial.quote}”
              </p>
              <footer className="flex items-center gap-3 mt-auto">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="h-7 w-7 object-cover shadow"
                  loading="lazy"
                  style={{ border: "1.5px solid #efefef" }}
                />
                <div>
                  <p className="text-xs text-[#222] font-medium leading-none">{testimonial.name}</p>
                  <p className="text-xs uppercase tracking-widest text-slate-500" style={{fontSize:'10.5px', letterSpacing:'.09em'}}>
                    {testimonial.role}
                  </p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StarIcon() {
  return (
    <span className="inline-flex items-center justify-center rounded-full bg-[#00956d] h-5 w-5">
      <svg
        viewBox="0 0 24 24"
        fill="white"
        className="h-3.5 w-3.5"
        role="img"
        aria-label="star"
      >
        <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.382 2.457a1 1 0 00-.363 1.118l1.292 3.982c.285.879-.755 1.607-1.54 1.072l-3.395-2.344a1 1 0 00-1.144 0l-3.395 2.344c-.784.535-1.825-.193-1.54-1.072l1.292-3.982a1 1 0 00-.363-1.118L4.047 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z" />
      </svg>
    </span>
  );
}
