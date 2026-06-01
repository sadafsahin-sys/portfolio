import { content } from "@/lib/content";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0f1a]/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-mono text-sm font-bold tracking-tight">
          <span className="text-emerald-400">{"<"}</span>
          {content.name.split(" ")[0]}
          <span className="text-emerald-400">{" />"}</span>
        </a>
        <ul className="hidden gap-6 text-sm text-white/70 sm:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="transition-colors hover:text-emerald-400"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="rounded-full bg-emerald-500 px-4 py-1.5 text-sm font-medium text-[#06231a] transition-colors hover:bg-emerald-400"
        >
          Hire me
        </a>
      </nav>
    </header>
  );
}
