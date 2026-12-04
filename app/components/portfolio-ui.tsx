import type { ReactNode } from "react";
import type { Project } from "../portfolio";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section-grid">
      <h2 id={`${id}-title`} className="section-title">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" role="list">
      {items.map((item) => <li className="tag" key={item}>{item}</li>)}
    </ul>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-entry">
      <div>
        <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
        <p className="section-copy mt-2 mb-4">{project.description}</p>
        <Tags items={project.technologies} />
      </div>
      <div>
        <h4 className="font-semibold">Features ({project.features.length})</h4>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted marker:text-accent">
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
        <a className="project-link mt-5" href={project.repository}>
          {project.title} on GitHub
        </a>
      </div>
    </article>
  );
}
