import Link from "next/link";
import { paper } from "@/lib/content";

export default function NotFound() {
  return (
    <main id="main" className="page grid min-h-[100svh] place-items-center py-16">
      <div className="flex max-w-[640px] flex-col items-center gap-5 text-center">
        <Link href="/" className="masthead text-[clamp(2.4rem,8vw,4rem)]">
          {paper.name}
        </Link>
        <div className="rule-double w-full" />
        <p className="kicker text-red">Correction</p>
        <h1 className="headline text-[clamp(2.2rem,6vw,3.6rem)]">This page does not exist.</h1>
        <p className="deck text-[1.15rem]">
          An earlier edition may have linked here in error. The work, skills and contact details are on the front page.
        </p>
        <Link href="/" className="btn btn-ink">
          Back to the front page
        </Link>
      </div>
    </main>
  );
}
