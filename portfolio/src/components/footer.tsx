import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-black/5 dark:border-white/10 py-10">
      <div className="container mx-auto max-w-6xl px-6 text-sm text-foreground/70 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href={siteConfig.github} target="_blank" rel="noreferrer" className="hover:text-foreground">GitHub</a>
          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="hover:text-foreground">LinkedIn</a>
          <a href="/sitemap.xml" className="hover:text-foreground">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}

