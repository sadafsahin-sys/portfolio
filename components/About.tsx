import Section from "./Section";
import { content } from "@/lib/content";

export default function About() {
  return (
    <Section id="about" eyebrow="// who I am" title="About">
      <div className="grid gap-10 md:grid-cols-3">
        <div className="space-y-4 text-white/70 md:col-span-2">
          {content.about.map((paragraph, i) => (
            <p key={i} className="text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
        <ul className="space-y-3">
          {content.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-white/80"
            >
              <span className="mt-0.5 text-emerald-400">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
