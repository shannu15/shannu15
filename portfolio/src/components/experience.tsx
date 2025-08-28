import { Section } from "./ui/section";
import { education, experiences } from "@/data/site";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-8">
        {experiences.map((e) => (
          <div
            key={e.company + e.period}
            className="rounded-2xl border border-black/5 dark:border-white/10 p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-medium">
                {e.role} — {e.company}
              </h3>
              <p className="text-sm text-foreground/60">{e.period}</p>
            </div>
            <p className="text-sm text-foreground/60 mt-1">{e.location}</p>
            <ul className="mt-4 list-disc pl-5 space-y-2 text-sm">
              {e.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="mt-12 text-lg font-medium">Education</h3>
      <div className="mt-4 space-y-4">
        {education.map((ed) => (
          <div key={ed.school} className="flex items-baseline justify-between gap-2">
            <div>
              <p className="font-medium">{ed.school}</p>
              <p className="text-sm text-foreground/70">{ed.credential}</p>
            </div>
            <p className="text-sm text-foreground/60">{ed.period}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

