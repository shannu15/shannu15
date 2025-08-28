import { Section } from "./ui/section";
import { bio, siteConfig } from "@/data/site";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="prose prose-zinc dark:prose-invert max-w-none">
        <p>
          {bio}
        </p>
        <p>
          Currently based in {siteConfig.location}. I enjoy building systems at the
          intersection of AI and product engineering with a focus on clarity,
          performance, and a polished user experience.
        </p>
      </div>
    </Section>
  );
}

