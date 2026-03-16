import OSWindow from "./OSWindow";

const skillCategories = [
  {
    label: "Languages",
    skills: ["Go", "JavaScript", "TypeScript", "Python", "C", "SQL"],
  },
  {
    label: "Frameworks & Libraries",
    skills: ["React", "Next.js", "Node.js", "Express", "FastAPI", "TailwindCSS"],
  },
  {
    label: "Databases",
    skills: ["ClickHouse", "PostgreSQL", "MongoDB", "Supabase"],
  },
  {
    label: "Tools & Technologies",
    skills: ["Git", "Docker", "Linux", "NGINX", "Azure"],
  },
];

export default function SkillsSection() {
  return (
    <OSWindow title="tech_stack.config" sectionId="skills" sectionLabel="// skills">
      {skillCategories.map((cat) => (
        <div key={cat.label} className="mb-4 last:mb-0">
          <div className="text-[11px] uppercase tracking-wider text-text-muted font-semibold mb-2">
            {cat.label}
          </div>
          <div className="flex flex-wrap gap-2">
            {cat.skills.map((skill) => (
              <span
                key={skill}
                className="bg-surface-hover border border-border px-3.5 py-1.5 rounded-md text-xs text-text-secondary font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </OSWindow>
  );
}
