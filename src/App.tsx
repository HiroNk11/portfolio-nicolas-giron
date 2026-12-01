import External from "./components/ExternalLink";
import Resume from "./components/Resume";
import ProjectCard from "./components/ProjectCard";
import { asset } from "./lib/assets";
import { useEffect, useState } from "react";
import {
  copy,
  education,
  experience,
  gallery,
  profile,
  stages,
  toolkit,
  type Language,
  type Localized,
} from "./data/profile";
import { commerce, projects, type Category } from "./data/projects";

function initialLanguage(): Language {
  try {
    return localStorage.getItem("portfolio-language") === "es" ? "es" : "en";
  } catch {
    return "en";
  }
}
export default function App() {
  const [lang, setLang] = useState<Language>(initialLanguage);
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState<Category | "all">("all");
  const [snapshot, setSnapshot] = useState(1);
  const t = (value: Localized) => value[lang];
  useEffect(() => {
    document.documentElement.lang = lang;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", profile.introduction[lang]);
    document.title = `${profile.name} | Software & AI Product Engineer`;
    try {
      localStorage.setItem("portfolio-language", lang);
    } catch {
      /* Storage may be unavailable in private browsing. */
    }
  }, [lang]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  const resumeFile = asset(`cv-nicolas-giron${lang === "es" ? "-es" : ""}.pdf`);
  if (new URLSearchParams(window.location.search).get("view") === "resume")
    return <Resume lang={lang} />;
  return (
    <>
      <a className="skip-link" href="#main">
        {t(copy.skip)}
      </a>
      <header className="site-header">
        <div className="shell header-inner">
          <a href="#" className="wordmark" aria-label="NG. — Nicolás Girón">
            NG<span>.</span>
          </a>
          <nav
            id="main-nav"
            aria-label={t(copy.menu)}
            className={menu ? "nav open" : "nav"}
          >
            {[
              ["work", copy.work],
              ["experience", copy.experience],
              ["contact", copy.contact],
            ].map(([id, label]) => (
              <a
                key={id as string}
                href={`#${id}`}
                onClick={() => setMenu(false)}
              >
                {t(label as Localized)}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <div
              className="language-switch"
              role="group"
              aria-label={t(copy.languageLabel)}
            >
              {(["en", "es"] as const).map((language) => (
                <button
                  key={language}
                  lang={language}
                  aria-pressed={lang === language}
                  onClick={() => setLang(language)}
                >
                  {language.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              className="menu-button"
              aria-controls="main-nav"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {t(copy.menu)}
            </button>
          </div>
        </div>
      </header>
      <main id="main">
        <section className="hero shell">
          <div className="hero-copy">
            <p className="eyebrow">{t(copy.heroLabel)}</p>
            <p className="identity">
              {profile.name}
              <span>{t(profile.role)}</span>
            </p>
            <h1>
              {t(profile.headline)}
              <br />
              <em>{t(profile.headlineAccent)}</em>
            </h1>
            <p className="lead">{t(profile.introduction)}</p>
            <p className="background">{t(profile.background)}</p>
            <div className="actions">
              <a className="button primary" href="#work">
                {t(copy.viewWork)}
              </a>
              <a className="button" href={resumeFile} download>
                {t(copy.resume)}
              </a>
            </div>
            <div className="hero-meta">
              <span>{profile.location}</span>
              <External href={profile.github}>GitHub</External>
              <External href={profile.linkedin}>LinkedIn</External>
            </div>
          </div>
          <aside className="hero-visual" aria-label={commerce.title}>
            <div className="visual-bar">
              <span>{commerce.title}</span>
              <span className="mono">.NET / REACT / AI</span>
            </div>
            <img
              src={asset("projects/05-ai-order-drafting.png")}
              alt={t(gallery[1].caption)}
              fetchPriority="high"
              width="1440"
              height="1080"
            />
            <div className="visual-bottom">
              <span className="mono">{t(stages[3].title)}</span>
              <p>{t(copy.aiBoundary)}</p>
            </div>
            <div className="evidence-strip">
              <div>
                <strong>{commerce.backendTests}</strong>
                <span>{t(copy.backendTests)}</span>
              </div>
              <div>
                <strong>{commerce.frontendTests}</strong>
                <span>{t(copy.frontendTests)}</span>
              </div>
              <div>
                <strong>{stages.length}</strong>
                <span>{t(copy.stagesLabel)}</span>
              </div>
            </div>
          </aside>
        </section>
        <section id="work" className="case-study section">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{t(copy.featured)}</p>
                <h2>{t(copy.caseTitle)}</h2>
              </div>
              <span className="project-name mono">{commerce.title}</span>
            </div>
            <div className="case-intro">
              <p className="lead">{t(commerce.description)}</p>
              <div>
                <div className="actions">
                  <External
                    href={commerce.repository}
                    className="button primary"
                  >
                    {t(copy.repository)}
                  </External>
                  <External href={commerce.demo} className="button">
                    {t(copy.demo)}
                  </External>
                </div>
                <p className="small muted">{t(copy.demoNote)}</p>
              </div>
            </div>
            <ul className="tags">
              {commerce.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="case-grid">
              <div className="stage-list">
                {stages.map((stage, index) => (
                  <details key={stage.title.en} open={index === 3}>
                    <summary>
                      {t(stage.title)}
                      <span aria-hidden="true">+</span>
                    </summary>
                    <p>{t(stage.body)}</p>
                  </details>
                ))}
              </div>
              <div className="gallery">
                <div
                  role="group"
                  aria-label={t(copy.galleryLabel)}
                  className="gallery-tabs"
                >
                  {gallery.map((item, index) => (
                    <button
                      key={item.file}
                      onClick={() => setSnapshot(index)}
                      aria-pressed={snapshot === index}
                    >
                      {t(item.label)}
                    </button>
                  ))}
                </div>
                <figure>
                  <a
                    href={asset(`projects/${gallery[snapshot].file}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={asset(`projects/${gallery[snapshot].file}`)}
                      alt={t(gallery[snapshot].caption)}
                      width="1440"
                      height="1080"
                      loading="lazy"
                    />
                  </a>
                  <figcaption>{t(gallery[snapshot].caption)}</figcaption>
                </figure>
                <div className="architecture">
                  <h3>{t(copy.architecture)}</h3>
                  <div className="architecture-flow mono">
                    {commerce.layers.map((layer) => (
                      <span key={layer}>{layer}</span>
                    ))}
                  </div>
                  <p className="small muted">{t(copy.architectureNote)}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section shell" id="projects">
          <p className="eyebrow">{t(copy.selected)}</p>
          <h2>{t(copy.selectedTitle)}</h2>
          <p className="section-description">{t(copy.selectedIntro)}</p>
          <div
            className="filter-bar"
            role="group"
            aria-label={t(copy.filterLabel)}
          >
            {(["all", "fullstack", "security", "ai"] as const).map(
              (category) => (
                <button
                  key={category}
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                >
                  {t(copy[category])}
                </button>
              ),
            )}
          </div>
          <div className="projects-grid" aria-live="polite">
            {projects
              .filter(
                (project) => filter === "all" || project.category === filter,
              )
              .map((project) => (
                <ProjectCard project={project} lang={lang} key={project.id} />
              ))}
          </div>
        </section>
        <section id="experience" className="section experience-section">
          <div className="shell">
            <p className="eyebrow">{t(copy.experienceLabel)}</p>
            <h2>{t(copy.experienceTitle)}</h2>
            <p className="section-description">{t(copy.experienceIntro)}</p>
            <div className="experience-grid">
              <div className="timeline">
                {experience.map((item) => (
                  <article key={item.period}>
                    <p className="mono period">{item.period}</p>
                    <div>
                      <h3>{t(item.title)}</h3>
                      <p className="company">
                        {typeof item.company === "string"
                          ? item.company
                          : t(item.company)}
                      </p>
                      <p>{t(item.body)}</p>
                    </div>
                  </article>
                ))}
              </div>
              <div className="education">
                <h3>{t(copy.education)}</h3>
                {education.map((item) => (
                  <article key={item.title.en}>
                    <p className="mono period">{item.period}</p>
                    <h4>{t(item.title)}</h4>
                    <p>
                      {typeof item.institution === "string"
                        ? item.institution
                        : t(item.institution)}
                    </p>
                  </article>
                ))}
              </div>
            </div>
            <div className="toolkit-heading">
              <h3>{t(copy.stack)}</h3>
              <span className="mono">.NET · SQL · REACT · PYTHON</span>
            </div>
            <div className="toolkit">
              {toolkit.map((group) => (
                <div key={group.name.en}>
                  <h4>{t(group.name)}</h4>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item.en}>{t(item)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className="section shell contact-section">
          <div>
            <p className="eyebrow">{t(copy.contactLabel)}</p>
            <h2>{t(copy.contactTitle)}</h2>
            <p className="section-description">{t(copy.contactIntro)}</p>
            <p className="muted">{profile.location}</p>
          </div>
          <div className="contact-actions">
            <External href={profile.linkedin} className="button primary">
              LinkedIn
            </External>
            <External href={profile.github} className="button">
              GitHub
            </External>
            <a
              className="button"
              href={resumeFile}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t(copy.viewResume)}
            </a>
            {profile.email ? (
              <>
                <a className="button" href={`mailto:${profile.email}`}>
                  {t(copy.email)}
                </a>
                <a className="contact-email" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </>
            ) : (
              <p className="small muted">{t(copy.emailFallback)}</p>
            )}
          </div>
        </section>
      </main>
      <footer className="shell footer">
        <a href="#" className="wordmark">
          NG<span>.</span>
        </a>
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>{t(copy.footer)}</p>
      </footer>
    </>
  );
}
