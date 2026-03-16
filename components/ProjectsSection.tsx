import OSWindow from "./OSWindow";

const projects = [
  {
    name: "WayFinder",
    tech: "Next.js · Express · PostgreSQL · Chrome API",
    desc: "Chrome extension for visually impaired users to navigate the web using speech-to-text prompts",
  },
  {
    name: "Voya",
    tech: "FastAPI · React.js · Supabase · Nebius API",
    desc: "AI-powered travel agent that plans budget trips with flight & hotel links",
  },
  {
    name: "ClickHouse Query Analytics",
    tech: "Next.js · React · Go · ClickHouse",
    desc: "Monitoring tool for query logs, resource utilization, and insertion tracking",
  },
];

export default function ProjectsSection() {
  return (
    <OSWindow title="~/projects/" sectionId="projects" sectionLabel="// projects">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {projects.map((project) => (
          <div
            key={project.name}
            className="bg-[#f5f3ef] border border-border rounded-lg p-4"
          >
            <div className="font-bold text-sm text-text-primary mb-1">
              {project.name}
            </div>
            <div className="text-[11px] text-accent font-mono mb-2">
              {project.tech}
            </div>
            <div className="text-xs text-text-muted leading-relaxed">
              {project.desc}
            </div>
          </div>
        ))}
        <a
          href="https://github.com/jzf21"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-dashed border-border rounded-lg p-4 flex items-center justify-center text-text-muted text-sm hover:bg-surface-hover transition"
        >
          + More projects
        </a>
      </div>
    </OSWindow>
  );
}
