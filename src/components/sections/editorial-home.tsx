import Link from "next/link"

const featured = [
  {
    number: "01",
    name: "Kora",
    type: "Business management platform",
    status: "Built · Not yet released",
    summary:
      "A multi-company platform designed to bring inventory, sales and day-to-day business operations into one coherent workspace.",
    role: "Independent project",
    stack: ["Next.js", "TypeScript", "Backend", "Database"],
    slug: "kora",
  },
  {
    number: "02",
    name: "Outpost",
    type: "Developer infrastructure",
    status: "Published on npm",
    summary:
      "A standalone server that exposes local system capabilities to AI agents through the Model Context Protocol.",
    role: "Independent project",
    stack: ["Nitro", "H3", "MCP", "OAuth 2.1", "SQLite", "Bun"],
    slug: "outpost",
  },
  {
    number: "03",
    name: "CoopLedger",
    type: "Cooperative fintech · MIABE Hackathon",
    status: "Prototype",
    summary:
      "A blockchain-enabled platform exploring transparency, accountability and digital services for agricultural cooperatives.",
    role: "Architecture & technical coordination · Backend and blockchain",
    stack: ["Node.js", "PostgreSQL", "Solidity", "Polygon", "React Native"],
    slug: "coopledger",
  },
] as const

const experiments = [
  {
    name: "AllnOne+",
    description: "A mobile companion for student timetables, sessions and available study rooms.",
    meta: "Flutter · Released on GitHub",
    href: "https://github.com/georgesnoe/allnoneplus",
  },
  {
    name: "LazyKube.nvim",
    description: "A Neovim workflow extension for working with Kubernetes.",
    meta: "Lua · Independent project",
    href: "https://github.com/georgesnoe/lazykube.nvim",
  },
  {
    name: "LazyGitHub.nvim",
    description: "A Neovim extension that brings GitHub workflows closer to the editor.",
    meta: "Lua · Independent project",
    href: "https://github.com/georgesnoe/lazygithub.nvim",
  },
  {
    name: "Don't Quote the AI",
    description: "Open-source localization contribution, helping make the project available to more people.",
    meta: "Open-source contribution · Translation",
    href: "https://github.com/georgesnoe/dontquotetheai",
  },
] as const

const copy = {
  en: {
    nav: ["Work", "Expertise", "About", "Contact"],
    availability: "Open to meaningful opportunities",
    eyebrow: "Software engineer · Lomé, Togo",
    headlineA: "I turn complex",
    headlineB: "problems into",
    headlineC: "useful software.",
    intro:
      "I'm Georges-Noé — a software engineer interested in thoughtful architecture, developer tools and digital products that solve real problems.",
    work: "Explore selected work",
    contact: "Let's talk",
    selected: "Selected work",
    selectedDesc: "A few projects that reflect how I think, build and collaborate.",
    viewProject: "Explore project",
    experiments: "Experiments & open source",
    experimentsDesc: "Smaller tools, independent explorations and contributions to projects I value.",
    expertise: "What I work on",
    expertiseDesc: "From shaping a system to shipping the interface, I enjoy connecting the pieces.",
    areas: [
      ["Software engineering", "Building reliable web and mobile applications with attention to maintainability and product quality."],
      ["System architecture", "Thinking through boundaries, data flows, integrations and the trade-offs behind technical decisions."],
      ["Developer tooling", "Creating tools and workflows that make software development clearer and more productive."],
    ],
    about: "A little about me",
    aboutText:
      "I enjoy exploring ideas across software, systems and entrepreneurship. My approach is grounded in curiosity, practical experimentation and a desire to understand not only how things work, but why they should exist.",
    aboutLink: "More about my approach",
    contactTitle: "Have something worth building?",
    contactText: "I'm open to conversations about engineering opportunities, freelance work and thoughtful collaborations.",
    email: "Send me an email",
    github: "GitHub",
    linkedin: "LinkedIn",
    footer: "Designed and built with care.",
    status: "Project status",
  },
  fr: {
    nav: ["Projets", "Expertise", "À propos", "Contact"],
    availability: "Ouvert aux opportunités intéressantes",
    eyebrow: "Ingénieur logiciel · Lomé, Togo",
    headlineA: "Je transforme",
    headlineB: "les problèmes",
    headlineC: "complexes en logiciels utiles.",
    intro:
      "Je suis Georges-Noé, ingénieur logiciel. Je m'intéresse à l'architecture, aux outils développeur et aux produits numériques qui répondent à de vrais besoins.",
    work: "Découvrir mes projets",
    contact: "Discutons",
    selected: "Projets sélectionnés",
    selectedDesc: "Quelques réalisations qui illustrent ma façon de réfléchir, de construire et de collaborer.",
    viewProject: "Découvrir le projet",
    experiments: "Expérimentations & open source",
    experimentsDesc: "Outils personnels, explorations techniques et contributions à des projets que j'apprécie.",
    expertise: "Mes domaines d'intervention",
    expertiseDesc: "De la conception d'un système à la livraison de son interface, j'aime relier les différentes pièces.",
    areas: [
      ["Ingénierie logicielle", "Développer des applications web et mobiles fiables, avec une attention particulière à la maintenabilité et à la qualité produit."],
      ["Architecture système", "Réfléchir aux frontières, aux flux de données, aux intégrations et aux compromis techniques."],
      ["Outils développeur", "Créer des outils et des workflows qui rendent le développement logiciel plus clair et plus productif."],
    ],
    about: "Quelques mots sur moi",
    aboutText:
      "J'aime explorer les idées à la croisée du logiciel, des systèmes et de l'entrepreneuriat. Mon approche repose sur la curiosité, l'expérimentation et l'envie de comprendre non seulement comment les choses fonctionnent, mais aussi pourquoi elles devraient exister.",
    aboutLink: "En savoir plus sur mon approche",
    contactTitle: "Un projet qui mérite d'être construit ?",
    contactText: "Je suis ouvert aux échanges autour d'opportunités professionnelles, de missions freelance et de collaborations réfléchies.",
    email: "M'envoyer un email",
    github: "GitHub",
    linkedin: "LinkedIn",
    footer: "Conçu et développé avec soin.",
    status: "État du projet",
  },
} as const

function MediaPlaceholder({ label }: { label: string }) {
  return (
    <div className="media-placeholder" aria-label={`Placeholder média : ${label}`}>
      <span className="media-placeholder__grid" aria-hidden="true" />
      <span className="media-placeholder__mark" aria-hidden="true">G/N</span>
      <span className="media-placeholder__label">Project visual · {label}</span>
    </div>
  )
}

export function EditorialHome({ locale = "en" }: { locale?: "en" | "fr" }) {
  const t = copy[locale]
  const prefix = locale === "fr" ? "/fr" : ""
  const navTargets = ["#work", "#expertise", "#about", "#contact"]
  return (
    <main>
      <section className="hero-shell" id="top">
        <div className="site-container">
          <div className="hero-topline">
            <span>{t.eyebrow}</span>
            <span className="availability"><i />{t.availability}</span>
          </div>
          <div className="hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">Independent thinking. Intentional engineering.</p>
              <h1>
                {t.headlineA}<br />
                <span>{t.headlineB}</span><br />
                {t.headlineC}
              </h1>
              <p className="hero-intro">{t.intro}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">{t.work}<span aria-hidden="true">↗</span></a>
                <a className="text-link" href="#contact">{t.contact}<span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <div className="hero-art" aria-label="Abstract geometric illustration">
              <div className="hero-art__frame">
                <div className="hero-art__orb" />
                <div className="hero-art__line hero-art__line--one" />
                <div className="hero-art__line hero-art__line--two" />
                <span className="hero-art__index">GN / 26</span>
                <span className="hero-art__caption">Build with intent.</span>
              </div>
              <span className="hero-art__side">SOFTWARE · SYSTEMS · IDEAS</span>
            </div>
          </div>
          <div className="hero-bottomline">
            <span>Scroll to explore</span>
            <span>01 — 04</span>
          </div>
        </div>
      </section>

      <section className="section section-work" id="work">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A selection of things I've made</p>
              <h2>{t.selected}<span className="heading-period">.</span></h2>
            </div>
            <p>{t.selectedDesc}</p>
          </div>
          <div className="featured-grid">
            {featured.map((project, index) => (
              <article className={`project-card project-card--${index + 1}`} key={project.name}>
                <MediaPlaceholder label={project.name} />
                <div className="project-card__body">
                  <div className="project-card__meta">
                    <span>{project.number} / 03</span>
                    <span>{project.status}</span>
                  </div>
                  <p className="project-type">{project.type}</p>
                  <h3>{project.name}</h3>
                  <p className="project-summary">{project.summary}</p>
                  <p className="project-role">{project.role}</p>
                  <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <a className="text-link" href={`https://github.com/georgesnoe/${project.slug === "kora" ? "kora-backend" : project.slug}`} target="_blank" rel="noreferrer">
                    {t.viewProject}<span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-expertise" id="expertise">
        <div className="site-container">
          <div className="section-heading">
            <div><p className="eyebrow">How I create value</p><h2>{t.expertise}<span className="heading-period">.</span></h2></div>
            <p>{t.expertiseDesc}</p>
          </div>
          <div className="expertise-grid">
            {t.areas.map((area, index) => (
              <article className="expertise-card" key={area[0]}>
                <span className="expertise-index">0{index + 1}</span>
                <h3>{area[0]}</h3>
                <p>{area[1]}</p>
                <span className="expertise-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-experiments">
        <div className="site-container">
          <div className="section-heading">
            <div><p className="eyebrow">Beyond the main projects</p><h2>{t.experiments}<span className="heading-period">.</span></h2></div>
            <p>{t.experimentsDesc}</p>
          </div>
          <div className="experiment-list">
            {experiments.map((item, index) => (
              <a className="experiment-row" href={item.href} target="_blank" rel="noreferrer" key={item.name}>
                <span className="experiment-number">0{index + 1}</span>
                <span className="experiment-main"><strong>{item.name}</strong><small>{item.description}</small></span>
                <span className="experiment-meta">{item.meta}</span>
                <span className="experiment-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-about" id="about">
        <div className="site-container about-layout">
          <div>
            <p className="eyebrow">Curiosity in practice</p>
            <h2>{t.about}<span className="heading-period">.</span></h2>
          </div>
          <div className="about-copy">
            <p>{t.aboutText}</p>
            <Link href={`${prefix}/about`} className="text-link">{t.aboutLink}<span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="section section-contact" id="contact">
        <div className="site-container contact-panel">
          <div>
            <p className="eyebrow">Start a conversation</p>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactText}</p>
          </div>
          <div className="contact-actions">
            <a className="button button-light" href="mailto:georges.ahombo@gmail.com">{t.email}<span aria-hidden="true">↗</span></a>
            <div className="social-links">
              <a href="https://github.com/georgesnoe" target="_blank" rel="noreferrer">{t.github} ↗</a>
              <a href="https://linkedin.com/in/kossigeorgesnoeahombo" target="_blank" rel="noreferrer">{t.linkedin} ↗</a>
            </div>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="site-container"><span>GEORGES-NOÉ / 2026</span><span>{t.footer}</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </main>
  )
}
