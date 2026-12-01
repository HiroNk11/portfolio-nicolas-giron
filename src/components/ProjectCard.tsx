import { copy, type Language, type Localized } from "../data/profile";
import type { Project } from "../data/projects";
import External from "./ExternalLink";
import { asset } from "../lib/assets";
export default function ProjectCard({
  project,
  lang,
}: {
  project: Project;
  lang: Language;
}) {
  const t = (value: Localized) => value[lang];
  return (
    <article className="project-card" data-testid="project-card">
      {project.image ? (
        <img
          className="project-image"
          src={asset(`projects/${project.image}`)}
          alt={`${project.title} — ${t(copy.demo)}`}
          loading="lazy"
          width="1440"
          height="1080"
        />
      ) : (
        <div
          className={`project-diagram ${project.category}`}
          aria-hidden="true"
        >
          <span className="mono diagram-label">
            {project.category === "security"
              ? "RBAC / ITGC"
              : "AGENT / EVALUATION"}
          </span>
          {(project.diagram ?? []).map((step) => (
            <span key={step.en} className="diagram-step">
              {t(step)}
            </span>
          ))}
        </div>
      )}
      <div className="project-content">
        <p className="category mono">{t(copy[project.category])}</p>
        <h3>{project.title}</h3>
        <p>{t(project.description)}</p>
        <ul className="tags">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="project-links">
          {project.repository ? (
            <External href={project.repository}>{t(copy.repository)}</External>
          ) : (
            <span className="small muted">{t(copy.localMvp)}</span>
          )}
          {project.demo && (
            <External href={project.demo}>{t(copy.demo)}</External>
          )}
        </div>
      </div>
    </article>
  );
}
