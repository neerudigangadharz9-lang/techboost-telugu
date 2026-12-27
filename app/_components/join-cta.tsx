export function JoinCta() {
  return (
    <section
      id="join"
      aria-labelledby="join-title"
      className="glass flex scroll-mt-28 flex-col items-start gap-6 rounded-3xl p-8 md:p-14"
    >
      <h2 id="join-title" className="max-w-2xl text-3xl font-bold tracking-tight text-balance md:text-5xl">
        మీ టెక్ ప్రయాణం <span className="text-neon">ఇక్కడ మొదలవుతుంది.</span>
      </h2>
      <p className="max-w-xl text-lg leading-relaxed text-pretty text-mist">
        Your tech journey starts here. Pick a topic, watch your first lesson, and
        build something today.
      </p>
      <a
        href="#topics"
        className="rounded-full bg-neon px-6 py-3 font-semibold text-ink transition-opacity hover:opacity-90"
      >
        Choose your first topic
      </a>
    </section>
  );
}
