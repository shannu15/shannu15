import { Section } from "./ui/section";
import { skills } from "@/data/site";

export function Skills() {
  const grouped = skills.reduce<Record<string, string[]>>((acc, s) => {
    acc[s.category] ||= [];
    acc[s.category].push(s.name);
    return acc;
  }, {});
  return (
    <Section id="skills" title="Skills">
      <div className="grid md:grid-cols-3 gap-6">
        {Object.entries(grouped).map(([cat, items]) => (
          <div key={cat} className="rounded-2xl border border-black/5 dark:border-white/10 p-6">
            <h3 className="font-medium mb-3">{cat}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full bg-foreground/5 text-foreground/80 text-sm"
                >
                  {i}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

