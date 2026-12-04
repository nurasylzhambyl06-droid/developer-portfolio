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
    <article className="project-card">
      <div className="project-intro">
        <h3 className="text-3xl font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-3 mb-5 text-muted">{project.description}</p>
        <Tags items={project.technologies} />
      </div>
      <div className="project-details">
        <h4 className="label">Features</h4>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted marker:text-accent">
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
        <a className="button button-outline mt-6" href={project.repository}>
          {project.title} on GitHub
        </a>
      </div>
    </article>
  );
}
