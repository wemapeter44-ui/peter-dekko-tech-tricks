import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container, Section } from "@/components/layout/Section";
import { posts } from "@/data/posts";

type Params = { slug: string };

// Same format as the article cards, so dates match across the site
const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: "article" },
  };
}

// Turns the simple article text into HTML.
// Supports "## Heading", "- bullet" lists, and paragraphs separated by blank lines.
function renderArticle(content: string) {
  const blocks = content.trim().split(/\n\s*\n/);

  return blocks.map((block, index) => {
    const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
    if (lines.length === 0) return null;

    if (lines[0].startsWith("## ")) {
      const rest = lines.slice(1).join(" ");
      return (
        <div key={index}>
          <h2 className="mt-12 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {lines[0].slice(3)}
          </h2>
          {rest ? <p className="mt-4">{rest}</p> : null}
        </div>
      );
    }

    if (lines.every((line) => line.startsWith("- "))) {
      return (
        <ul key={index} className="mt-4 list-disc space-y-2 pl-5 marker:text-accent">
          {lines.map((line) => (
            <li key={line}>{line.slice(2)}</li>
          ))}
        </ul>
      );
    }

    return (
      <p key={index} className="mt-4">
        {lines.join(" ")}
      </p>
    );
  });
}

export default async function PostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const date = new Date(post.date);

  return (
    <Section>
      <Container className="max-w-3xl">
        <Link
          href="/tech-hub"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft size={14} aria-hidden="true" /> All articles
        </Link>

        <div className="mt-8 flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted">
          <time dateTime={date.toISOString()}>{dateFormatter.format(date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime}</span>
        </div>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {post.title}
        </h1>

        {post.tags.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border px-2 py-0.5 text-[11px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        <div className="mt-6 h-px w-full bg-border" />

        <article className="mt-8 pb-16 text-base leading-8 text-muted">
          {renderArticle(post.content)}
        </article>

        <div className="border-t border-border pt-8">
          <Link href="/tech-hub" className="btn-secondary">
            <ArrowLeft size={14} aria-hidden="true" /> Back to all articles
          </Link>
        </div>
      </Container>
    </Section>
  );
}