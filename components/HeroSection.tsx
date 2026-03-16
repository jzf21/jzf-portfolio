import OSWindow from "./OSWindow";

export default function HeroSection() {
  return (
    <OSWindow title="portfolio.exe — Jozef Neelamkavil" sectionId="hero" sectionLabel="// welcome">
      <div className="text-sm text-text-muted mb-1">👋 Hey there, I&apos;m</div>
      <h1 className="text-3xl font-extrabold text-text-primary mb-1.5">
        Jozef Antony Neelamkavil
      </h1>
      <p className="text-lg text-text-secondary mb-4">Full Stack Engineer</p>
      <p className="text-sm text-text-muted leading-relaxed mb-5 max-w-lg">
        I build high-performance analytical systems and web applications.
        Currently at View26 GmbH, migrating databases and parallelizing queries
        with Go. I love working with ClickHouse, React, and everything in between.
      </p>
      <div className="flex gap-3">
        <a
          href="#projects"
          className="bg-accent text-white px-5 py-2.5 rounded-lg font-semibold text-sm shadow-[0_2px_8px_var(--accent-shadow)] hover:brightness-110 transition"
        >
          View Projects
        </a>
        <a
          href="/resume.pdf"
          download
          className="bg-surface-hover text-text-secondary border border-border px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-border transition"
        >
          Download CV
        </a>
      </div>
    </OSWindow>
  );
}
