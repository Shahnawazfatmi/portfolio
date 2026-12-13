import { site } from "@/lib/content";

export default function SiteFooter() {
  return (
    <footer className="relative border-t border-line bg-bg/70 pb-[calc(28px+env(safe-area-inset-bottom,0px))] pt-8 backdrop-blur-md">
      <div className="shell flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {site.name} · AI Engineer · Built with Next.js and Three.js
        </p>
        <ul className="flex flex-wrap gap-5">
          <li><a className="hover:text-ink" href={site.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
          <li><a className="hover:text-ink" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
          <li><a className="hover:text-ink" href={site.huggingface} target="_blank" rel="noopener noreferrer">Hugging Face ↗</a></li>
          <li><a className="hover:text-ink" href={site.influport} target="_blank" rel="noopener noreferrer">InfluPort ↗</a></li>
        </ul>
      </div>
    </footer>
  );
}
