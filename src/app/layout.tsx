import type { Metadata, Viewport } from "next"
import { IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/chrome/navbar"
import { siteConfig } from "@/lib/site-config"

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" })
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })
const ibmPlexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-ibm-plex-mono", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "Georges-Noé — Software Engineer", template: "%s | Georges-Noé" },
  description: "Software engineer focused on thoughtful architecture, developer tools and useful digital products.",
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: { type: "website", url: siteConfig.url, siteName: siteConfig.siteName, title: "Georges-Noé — Software Engineer", description: "Thoughtful architecture, developer tools and useful digital products." },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = { themeColor: "#151c29", width: "device-width", initialScale: 1 }

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable}`}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  )
}
