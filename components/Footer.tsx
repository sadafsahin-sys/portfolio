import { content } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="mt-auto py-8 text-center text-sm text-white/40">
      <p>
        © {new Date().getFullYear()} {content.name}. Built with Next.js &
        Tailwind CSS.
      </p>
    </footer>
  );
}
