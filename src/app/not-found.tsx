import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-[100svh] place-items-center bg-[radial-gradient(ellipse_at_50%_40%,#0d1710_0%,#05070a_60%)]">
      <div className="shell flex flex-col items-start gap-6">
        <p className="label">
          <span className="text-signal">error_404</span> // this neuron didn&apos;t fire
        </p>
        <h1 className="display text-[clamp(2.6rem,8vw,6rem)]">Page not found.</h1>
        <p className="max-w-[46ch] text-lg text-ink/75">The page you followed doesn&apos;t exist. The work, the startup and the contact form are all on the home page.</p>
        <Link href="/" className="btn btn-signal">
          Back to the start <span aria-hidden="true">→</span>
        </Link>
      </div>
    </main>
  );
}
