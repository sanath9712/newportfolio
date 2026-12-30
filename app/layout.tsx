import type { Metadata, Viewport } from "next";
import "@fontsource-variable/schibsted-grotesk";
import "./globals.css";
import { links } from "./data";

const description = "Software engineer in cloud networking.";

export const metadata: Metadata = {
  metadataBase: new URL("https://sanathbhimsen.com"),
  title: "Sanath Bhimsen, software engineer",
  description,
  alternates: { canonical: "/" },
  openGraph: { title: "Sanath Bhimsen", description, url: "/", type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1a3fe0" },
    { media: "(prefers-color-scheme: dark)", color: "#05081a" },
  ],
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sanath Bhimsen",
  jobTitle: "Software Engineer",
  alumniOf: ["Boston University", "PES University"],
  url: "https://sanathbhimsen.com",
  sameAs: [links.github, links.linkedin],
};

// Applies a saved light/dark choice before first paint, so the page never flashes.
const themeScript = `try{const t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch{}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        {children}
      </body>
    </html>
  );
}
