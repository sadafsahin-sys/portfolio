import Section from "./Section";
import { content } from "@/lib/content";

const icons: Record<string, string> = {
  workflow: "⚙️",
  bot: "🤖",
  funnel: "🎯",
  code: "{ }",
};

export default function Services() {
  return (
    <Section id="services" eyebrow="// how I help" title="Services">
      <div className="grid gap-6 sm:grid-cols-2">
        {content.services.map((service) => (
          <div
            key={service.title}
            className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-emerald-400/40"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/10 text-lg font-mono text-emerald-300">
              {icons[service.icon] ?? "•"}
            </div>
            <h3 className="mb-2 text-lg font-semibold text-white">
              {service.title}
            </h3>
            <p className="text-sm leading-relaxed text-white/60">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
