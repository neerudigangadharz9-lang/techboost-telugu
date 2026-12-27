const topics = [
  {
    telugu: "వెబ్ డెవలప్‌మెంట్",
    title: "Web development",
    description: "HTML, CSS, JavaScript, React, and Next.js — from your first page to a deployed app.",
  },
  {
    telugu: "AI & మెషిన్ లెర్నింగ్",
    title: "AI & machine learning",
    description: "How AI models work, prompting, and building simple AI-powered tools of your own.",
  },
  {
    telugu: "ప్రోగ్రామింగ్ బేసిక్స్",
    title: "Programming basics",
    description: "Python fundamentals, logic, and problem solving for absolute beginners.",
  },
  {
    telugu: "కెరీర్ గైడెన్స్",
    title: "Career guidance",
    description: "Resumes, portfolios, interviews, and choosing the right path into tech jobs.",
  },
];

export function Topics() {
  return (
    <section id="topics" aria-labelledby="topics-title" className="flex scroll-mt-28 flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h2 id="topics-title" className="text-3xl font-bold tracking-tight text-balance md:text-5xl">
          What you&apos;ll learn
        </h2>
        <p className="max-w-xl leading-relaxed text-mist">
          Every topic is taught in Telugu, with the English technical terms you
          need on the job.
        </p>
      </div>
      <ul className="grid gap-4 md:grid-cols-2">
        {topics.map((topic) => (
          <li
            key={topic.title}
            className="glass flex flex-col gap-3 rounded-3xl p-6 transition-colors hover:border-volt md:p-8"
          >
            <span className="text-sm font-medium text-volt">{topic.telugu}</span>
            <h3 className="text-2xl font-semibold">{topic.title}</h3>
            <p className="leading-relaxed text-mist">{topic.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
