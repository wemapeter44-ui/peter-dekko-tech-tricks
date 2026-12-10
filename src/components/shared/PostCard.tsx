import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Post } from "@/types";

// An explicit locale keeps the date identical on the server and in the browser
const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export function PostCard({ post }: { post: Post }) {
  const date = new Date(post.date);

  return (
    <Link
      href={`/tech-hub/${post.slug}`}
      className="surface group flex flex-col p-6 transition hover:border-accent/40"
    >
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted">
        <time dateTime={date.toISOString()}>{dateFormatter.format(date)}</time>
        <span aria-hidden="true">·</span>
        <span>{post.readingTime}</span>
      </div>

      <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground">
        {post.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-muted">{post.excerpt}</p>

      <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-accent">
        Read article
        <ArrowRight
          size={14}
          aria-hidden="true"
          className="transition group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}