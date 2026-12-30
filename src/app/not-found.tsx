import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 pt-[76px] text-center">
      <div
        className="absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt/10 blur-[150px]"
        aria-hidden="true"
      />
      <div className="relative">
        <p className="label">Error 404</p>
        <h1 className="mt-6 font-display text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
          This Page Could Not Be Found
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-mist">
          The link may be old or mistyped. Head back to the homepage or read
          our trading guides instead.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn btn-volt">
            Back To Home <span className="arr" aria-hidden="true">→</span>
          </Link>
          <Link href="/guides" className="btn btn-ghost">
            Read The Guides
          </Link>
        </div>
      </div>
    </section>
  );
}
