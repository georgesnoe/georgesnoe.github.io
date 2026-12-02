import { siteConfig } from "@/lib/site-config"

export function Footer({ locale = "en" }: { locale?: "en" | "fr" }) {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <span>GEORGES-NOÉ / 2026</span>
        <span>{locale === "fr" ? "Conçu et développé avec soin." : "Designed and built with care."}</span>
        <a href="#top">{locale === "fr" ? "Retour en haut ↑" : "Back to top ↑"}</a>
      </div>
    </footer>
  )
}
