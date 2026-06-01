import Section from "./Section";
import { content } from "@/lib/content";

export default function Contact() {
  const { email, fiverr, github } = content.contact;

  const channels = [
    { label: "Email", value: email, href: `mailto:${email}` },
    { label: "Fiverr", value: "View my Fiverr profile", href: fiverr },
    { label: "GitHub", value: "@" + github.split("/").pop(), href: github },
  ];

  return (
    <Section id="contact" eyebrow="// let's talk" title="Get in touch">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
        <p className="mx-auto mb-8 max-w-xl text-lg text-white/70">
          Have a workflow that eats your time? Message me for a{" "}
          <span className="text-emerald-300">free analysis</span> and I&apos;ll
          show you what can be automated.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {channels.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              target={channel.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-emerald-400 hover:text-emerald-400"
            >
              {channel.label}
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}
