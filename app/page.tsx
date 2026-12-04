import { ProjectCard, Section, Tags } from "./components/portfolio-ui";
import { githubUrl, interests, learningGoals, ability, navigation, projects, skillGroups } from "./portfolio";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <div className="shell header-inner">
          <a href="#top" className="wordmark" aria-label="Nurasyl Zhambyl, back to top">NZ<span>.</span></a>
          <nav aria-label="Main navigation">
            <ul className="nav-list" role="list">
              {navigation.map(({ id, label }) => (
                <li key={id}><a href={`#${id}`}>{label}</a></li>
              ))}
            </ul>
          </nav>
          <a className="header-github" href={githubUrl}>GitHub</a>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <p className="label mb-3">Software development student</p>
          <h1 id="hero-title">Nurasyl Zhambyl<span>.</span></h1>
          <p className="hero-copy">
            I’m a second-year student at Astana IT University. I’m learning software
            development by building small apps and exploring the ideas behind them.
          </p>
          <div className="flex flex-wrap gap-3">
            <a className="button button-primary" href="#projects">View projects</a>
            <a className="button button-outline" href={githubUrl}>GitHub profile</a>
          </div>
        </section>

        <Section id="about" title="About me">
          <p className="section-copy">
            I’m 19 and interested in how software works, from the algorithms
            behind it to the decisions people make when they use it. I enjoy
            exploring connections between computing, psychology, and game theory.
          </p>
          <div className="mt-5"><Tags items={interests} /></div>
        </Section>

        <Section id="education" title="Education">
          <div className="education-row">
            <div>
              <h3 className="text-xl font-semibold">Astana IT University</h3>
              <p className="mt-1 text-muted">Undergraduate studies</p>
            </div>
            <p className="label">Second year</p>
          </div>
        </Section>

        <Section id="skills" title="Technical skills">
          <div className="grid gap-6 sm:grid-cols-2">
            {skillGroups.map(({ title, tools }) => (
              <div key={title}>
                <h3 className="mb-3 font-semibold">{title}</h3>
                <Tags items={tools} />
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="divide-y divide-line">
            {projects.map((project) => <ProjectCard key={project.repository} project={project} />)}
          </div>
        </Section>

        <Section id="development" title="Development approach">
          <p className="section-copy">
            I read official docs, trace existing codebases, refactor core data structures safely, and pick up new tools and patterns fast.
          </p>
          <div className="mt-5"><Tags items={ability} /></div>
        </Section>

        <Section id="learning" title="Current learning goals">
          <ul className="learning-list" role="list">
            {learningGoals.map(({ title, description }) => (
              <li key={title}>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-muted">{description}</p>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer className="shell footer">
        <p>Nurasyl Zhambyl</p>
        <a href={githubUrl}>GitHub profile</a>
      </footer>
    </>
  );
}
