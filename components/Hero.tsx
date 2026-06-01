import Image from "next/image";
import { content } from "@/lib/content";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function Hero() {
  return (
    <section
      id="top"
      className="glow relative overflow-hidden border-b border-white/10"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-6 py-24 text-center sm:py-32">
        <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-emerald-400/40 bg-white/5 shadow-lg shadow-emerald-500/10">
          {content.profilePicture ? (
            <Image
              src={content.profilePicture}
              alt={content.name}
              width={128}
              height={128}
              className="h-full w-full object-cover"
              priority
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-500/30 to-sky-500/30 text-3xl font-bold text-white">
              {initials(content.name)}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
              {content.name}
            </span>
          </h1>
          <p className="text-lg font-medium text-white/80 sm:text-xl">
            {content.title}
          </p>
          <p className="mx-auto max-w-2xl text-base text-white/60">
            {content.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="#projects"
            className="rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-[#06231a] transition-colors hover:bg-emerald-400"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/20 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:border-emerald-400 hover:text-emerald-400"
          >
            Get in touch
          </a>
          {content.resumeUrl ? (
            <a
              href={content.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:border-emerald-400 hover:text-emerald-400"
            >
              Résumé
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
