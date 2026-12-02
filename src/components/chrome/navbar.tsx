import Link from "next/link"

export function Navbar({ locale = "en" }: { locale?: "en" | "fr" }) {
  const isFrench = locale === "fr"
  const labels = isFrench ? ["Projets", "Expertise", "À propos", "Contact"] : ["Work", "Expertise", "About", "Contact"]
  const targets = ["#work", "#expertise", "#about", "#contact"]
  return (
    <header className="site-nav">
      <div className="site-container site-nav__inner">
        <Link href={isFrench ? "/fr" : "/"} className="site-brand" aria-label="Georges-Noé home">
          GEORGES-NOÉ<span>.</span>
        </Link>
        <nav aria-label="Main navigation" className="site-nav__links">
          {labels.map((label, index) => <a key={label} href={targets[index]}>{label}</a>)}
        </nav>
        <div className="site-nav__actions">
          <Link href={isFrench ? "/" : "/fr"} className="language-switch" hrefLang={isFrench ? "en" : "fr"}>{isFrench ? "EN" : "FR"}</Link>
          <a className="nav-contact" href="#contact">{isFrench ? "Parlons-en" : "Let's talk"} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </header>
  )
}
