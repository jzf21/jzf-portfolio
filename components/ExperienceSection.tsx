import OSWindow from "./OSWindow";

const experiences = [
  {
    role: "Full Stack Engineer",
    date: "Aug 2024 – Present",
    company: "View26 GmbH",
    location: "Remote",
    bullets: [
      "Designed ClickHouse schema for Charts & Reports, enabling high-performance analytical queries",
      "Led MongoDB → ClickHouse migration, reducing query times ~70%",
      "Parallelized query building with Go routines, eliminating sequential bottlenecks",
      "Migrated Atlassian Connect codebase to Forge remote",
    ],
  },
  {
    role: "Backend Developer Intern",
    date: "May 2024 – Sep 2024",
    company: "Mantis Tech",
    location: "Remote",
    bullets: [
      "Built staging database system with daily migration of recent data changes",
      "Optimized SQL queries to store only 6 months of data, reducing storage overhead",
      "Automated data synchronization processes for improved operational efficiency",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <OSWindow title="work_history.log" sectionId="experience" sectionLabel="// experience">
      {experiences.map((exp, i) => (
        <div
          key={exp.company}
          className={`${i < experiences.length - 1 ? "mb-5 pb-5 border-b border-border" : ""}`}
        >
          <div className="flex justify-between items-baseline mb-1">
            <span className="font-bold text-[15px] text-text-primary">{exp.role}</span>
            <span className="text-xs text-text-muted font-mono">{exp.date}</span>
          </div>
          <div className="text-[13px] text-accent font-semibold mb-2">
            {exp.company} · {exp.location}
          </div>
          <ul className="text-[13px] text-text-secondary leading-7 pl-4 list-disc">
            {exp.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
      ))}
    </OSWindow>
  );
}
