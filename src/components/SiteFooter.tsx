import { paper, site } from "@/lib/content";
import LocalTime from "./LocalTime";

const links = [
  { href: site.linkedin, label: "LinkedIn" },
  { href: site.github, label: "GitHub" },
  { href: site.huggingface, label: "Hugging Face" },
  { href: site.influport, label: "InfluPort" },
];

export default function SiteFooter() {
  return (
    <footer className="page pb-[calc(88px+env(safe-area-inset-bottom,0px))] pt-6">
      <div className="rule-double" />
      <div className="flex flex-col items-center gap-3 py-8 text-center">
        <a href="/" className="masthead text-[2.4rem]">
          {paper.name}
        </a>
        <p className="caption max-w-[60ch]">
          Printed and published in Gurugram, India by {site.name}. © {new Date().getFullYear()}. <LocalTime />.
        </p>
        <ul className="mt-2 flex flex-wrap justify-center gap-x-6 gap-y-2 font-sans text-[0.82rem]">
          {links.map((l) => (
            <li key={l.href}>
              <a className="link" href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label} ↗
              </a>
            </li>
          ))}
          <li>
            <a className="link" href="#top">
              Back to the front page ↑
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
