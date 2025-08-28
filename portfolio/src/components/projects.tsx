import Image from "next/image";
import { Section } from "./ui/section";
import { projects } from "@/data/site";

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <article
            key={p.title}
            className="group rounded-2xl border border-black/5 dark:border-white/10 overflow-hidden hover:shadow-xl transition-shadow"
          >
            <div className="relative h-44 w-full bg-foreground/5">
              {p.image ? (
                <Image src={p.image} alt={p.title} fill className="object-cover" />
              ) : null}
            </div>
            <div className="p-6">
              <h3 className="font-medium text-lg">{p.title}</h3>
              {p.period ? (
                <p className="text-xs text-foreground/60 mt-1">{p.period}</p>
              ) : null}
              <p className="text-sm text-foreground/80 mt-3">{p.description}</p>
              {p.tech && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs bg-foreground/5 px-2 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
              )}
              <div className="mt-5 flex gap-4">
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer" className="text-sm hover:underline">
                    Code
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer" className="text-sm hover:underline">
                    Demo
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

