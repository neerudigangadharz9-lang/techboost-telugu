const links = [
  { href: "#topics", label: "Topics" },
  { href: "#path", label: "How it works" },
  { href: "#join", label: "Join" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 px-5 pt-4 md:px-8">
      <nav
        aria-label="Main"
        className="glass mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full py-2 pr-2 pl-5"
      >
        <a href="#top" className="flex items-baseline gap-1 text-lg font-bold tracking-tight">
          TechBoost<span className="text-neon">Telugu</span>
        </a>
        <ul className="hidden items-center gap-6 text-sm text-mist md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-neon">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#join"
          className="rounded-full bg-neon px-4 py-2 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
        >
          Start learning
        </a>
      </nav>
    </header>
  );
}
