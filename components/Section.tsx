import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
};

export default function Section({ id, eyebrow, title, children }: SectionProps) {
  return (
    <section id={id} className="border-b border-white/10 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <p className="mb-2 font-mono text-sm text-emerald-400">{eyebrow}</p>
        <h2 className="mb-10 text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
