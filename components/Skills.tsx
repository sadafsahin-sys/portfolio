import Section from "./Section";
import { content } from "@/lib/content";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="// what I use" title="Skills & Tech Stack">
      <div className="grid gap-6 sm:grid-cols-2">
        {content.skills.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <h3 className="mb-4 text-lg font-semibold text-white">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
