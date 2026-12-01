import {
  copy,
  education,
  experience,
  profile,
  resumeHighlights,
  toolkit,
  type Language,
  type Localized,
} from "../data/profile";
import { commerce, projects } from "../data/projects";
export default function Resume({ lang }: { lang: Language }) {
  const t = (value: Localized) => value[lang];
  return (
    <main className="resume-page">
      <header>
        <h1>{profile.name}</h1>
        <p>{t(profile.role)}</p>
        <p>
          {profile.location} · <a href={profile.github}>GitHub: HiroNk11</a> ·{" "}
          <a href={profile.linkedin}>LinkedIn: nicolas-giron11</a>
        </p>
        {profile.email && (
          <p>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        )}
      </header>
      <h2>{t(copy.resumeHeading)}</h2>
      <p>
        {t(profile.introduction)} {t(profile.background)}
      </p>
      <h2>{t(copy.projectsHeading)}</h2>
      <h3>{commerce.title}</h3>
      <p>{t(commerce.description)}</p>
      <p>
        {commerce.backendTests} {t(copy.backendTests)} ·{" "}
        {commerce.frontendTests} {t(copy.frontendTests)}
      </p>
      <ul>
        {resumeHighlights.map((item) => (
          <li key={item.en}>{t(item)}</li>
        ))}
      </ul>
      <p>
        <a href={commerce.repository}>{commerce.repository}</a>
      </p>
      {projects.map((project) => (
        <section key={project.id}>
          <h3>{project.title}</h3>
          <p>
            {t(project.description)} {project.stack.join(" · ")}
          </p>
        </section>
      ))}
      <h2>{t(copy.experience)}</h2>
      {experience.map((item) => (
        <section key={item.period}>
          <h3>
            {t(item.title)} ·{" "}
            {typeof item.company === "string" ? item.company : t(item.company)}{" "}
            · {item.period}
          </h3>
          <p>{t(item.body)}</p>
        </section>
      ))}
      <h2>{t(copy.education)}</h2>
      {education.map((item) => (
        <p key={item.title.en}>
          {t(item.title)} ·{" "}
          {typeof item.institution === "string"
            ? item.institution
            : t(item.institution)}{" "}
          {item.period}
        </p>
      ))}
      <h2>{t(copy.stack)}</h2>
      {toolkit.map((group) => (
        <p key={group.name.en}>
          <strong>{t(group.name)}:</strong> {group.items.map(t).join(" · ")}
        </p>
      ))}
    </main>
  );
}
