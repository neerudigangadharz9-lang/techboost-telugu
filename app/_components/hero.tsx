export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="flex flex-col gap-8 pt-20 md:pt-32">
      <p className="w-fit rounded-full border border-neon/40 px-3 py-1 text-sm text-neon">
        తెలుగులో టెక్ · Tech in Telugu
      </p>
      <h1
        id="hero-title"
        className="max-w-4xl text-5xl leading-none font-bold tracking-tight text-balance md:text-7xl"
      >
        టెక్ నేర్చుకోండి,{" "}
        <span className="text-neon">మన భాషలో.</span>
      </h1>
      <p className="max-w-2xl text-lg leading-relaxed text-pretty text-mist md:text-xl">
        Coding, AI, and career skills explained in plain Telugu. Build real
        projects, understand the concepts behind them, and grow with a community
        that speaks your language.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <a
          href="#join"
          className="rounded-full bg-neon px-6 py-3 font-semibold text-ink transition-opacity hover:opacity-90"
        >
          Start learning free
        </a>
        <a
          href="#topics"
          className="glass rounded-full px-6 py-3 font-semibold transition-colors hover:text-neon"
        >
          Explore topics
        </a>
      </div>
    </section>
  );
}
