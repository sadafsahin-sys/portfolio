import Section from "./Section";
import { content } from "@/lib/content";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="// selected work" title="Projects">
      <div className="grid gap-6 md:grid-cols-2">
        {content.projects.map((project) => (
          <a
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition-all hover:-translate-y-1 hover:border-emerald-400/40"
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                {project.name}
              </h3>
              <span className="text-white/40 transition-colors group-hover:text-emerald-400">
                ↗
              </span>
            </div>
            <p className="mb-4 flex-1 text-sm leading-relaxed text-white/60">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-white/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
