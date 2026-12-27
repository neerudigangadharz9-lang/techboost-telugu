const steps = [
  {
    title: "Watch",
    description: "Short, focused lessons that explain one idea at a time in simple Telugu.",
  },
  {
    title: "Build",
    description: "Follow along with hands-on projects so the concept sticks.",
  },
  {
    title: "Share",
    description: "Show your work, ask questions, and learn alongside other Telugu learners.",
  },
];

export function LearningPath() {
  return (
    <section id="path" aria-labelledby="path-title" className="flex scroll-mt-28 flex-col gap-10">
      <h2 id="path-title" className="text-3xl font-bold tracking-tight text-balance md:text-5xl">
        How it works
      </h2>
      <ol className="flex flex-col gap-4 md:flex-row">
        {steps.map((step, index) => (
          <li key={step.title} className="flex flex-1 flex-col gap-4 border-t border-neon/40 pt-6">
            <span className="font-semibold text-neon" aria-hidden="true">
              Step {index + 1}
            </span>
            <h3 className="text-2xl font-semibold">{step.title}</h3>
            <p className="leading-relaxed text-mist">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
