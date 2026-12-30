import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import LongForm from "@/components/LongForm";
import CTASection from "@/components/CTASection";
import { GUIDES, getGuide } from "@/content/guides";
import { pageMeta, SITE_NAME } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  const meta = pageMeta({
    path: `/guides/${guide.slug}`,
    title: guide.metaTitle,
    description: guide.description,
    type: "article",
  });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: guide.published,
      modifiedTime: guide.updated,
    },
  };
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  return (
    <>
      <PageHero label="Trading Guide" title={guide.title} sub={guide.description} />

      <section>
        <div className="mx-auto max-w-7xl px-6 pt-12 lg:px-10">
          <nav aria-label="Breadcrumb" className="text-sm text-mist">
            <Link href="/" className="hover:text-volt">Home</Link>
            <span aria-hidden="true"> / </span>
            <Link href="/guides" className="hover:text-volt">Guides</Link>
            <span aria-hidden="true"> / </span>
            <span className="text-paper">{guide.metaTitle}</span>
          </nav>
          <p className="mt-4 text-sm text-mist">
            By the {SITE_NAME} Team · Updated{" "}
            <time dateTime={guide.updated}>{formatDate(guide.updated)}</time> ·{" "}
            {guide.readingMinutes} min read
          </p>
          <div className="mt-10 max-w-3xl space-y-5 text-lg leading-relaxed text-mist">
            {guide.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <LongForm
        label="Step By Step"
        title={guide.metaTitle}
        blocks={guide.sections}
        related={guide.related}
        className="mt-12"
      />

      <section className="border-t border-white/5 bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <h2 className="font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
            Key Takeaways
          </h2>
          <ul className="mt-8 max-w-3xl list-disc space-y-3 pl-5 text-lg leading-relaxed text-mist marker:text-volt">
            {guide.takeaways.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="mt-10 max-w-3xl text-sm leading-relaxed text-mist">
            This guide is for education only and is not financial advice.
            Trading involves risk, including the loss of your capital. Read our{" "}
            <Link href="/risk-disclaimer" className="text-volt hover:underline">
              Risk Disclaimer
            </Link>
            .
          </p>
        </div>
      </section>

      <CTASection
        title="Practise These Ideas Without Risking Money"
        sub="Use the paper trading simulator and backtesting tools to test what you learned."
        primary={{ label: "Get Started Free", href: "/#get-started" }}
        secondary={{ label: "More Trading Guides", href: "/guides" }}
      />
    </>
  );
}
