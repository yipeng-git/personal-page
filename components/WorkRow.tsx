import Link from "next/link";
import type { Work } from "@/content/works";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/Button";

export function FeaturedWork({ work }: { work: Work }) {
  return (
    <article className="grid gap-8 border-t border-line py-10 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-12 md:py-14">
      <div className="order-2 md:order-1">
        <div className="mb-3 flex items-center gap-3">
          <StatusBadge status={work.status} />
        </div>
        <h3 className="font-display text-3xl tracking-tight md:text-4xl">
          {work.name}
        </h3>
        <p className="mt-4 max-w-xl text-ink-muted">{work.summary}</p>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <Button href={work.href} external>
            打开产品
          </Button>
          {work.secondaryHref ? (
            <Button href={work.secondaryHref} variant="text" external>
              {work.secondaryLabel ?? "了解更多"}
            </Button>
          ) : null}
        </div>
      </div>
      <div className="order-1 md:order-2">
        <div className="aspect-[4/3] overflow-hidden rounded-[6px] border border-line bg-bg-elevated">
          <div className="flex h-full flex-col justify-between p-6 md:p-8">
            <p className="font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
              Featured product
            </p>
            <div>
              <p className="font-display text-4xl tracking-tight md:text-5xl">
                Paste It!
              </p>
              <p className="mt-2 text-sm text-ink-muted">
                Your Mac clipboard, remembered.
              </p>
            </div>
            <p className="text-sm text-ink-muted">paste-it.app</p>
          </div>
        </div>
      </div>
    </article>
  );
}

export function WorkRow({ work }: { work: Work }) {
  return (
    <a
      href={work.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-baseline justify-between gap-6 border-t border-line px-2 py-5 transition hover:bg-bg-elevated md:px-3"
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-lg font-medium tracking-tight group-hover:text-accent md:text-xl">
            {work.name}
          </h3>
          <StatusBadge status={work.status} />
        </div>
        <p className="mt-1 text-sm text-ink-muted md:text-[15px]">
          {work.summary}
        </p>
      </div>
      <span
        aria-hidden
        className="shrink-0 text-ink-muted transition group-hover:translate-x-0.5 group-hover:text-accent"
      >
        →
      </span>
    </a>
  );
}

export function LogRow({
  date,
  title,
  summary,
  href,
}: {
  date: string;
  title: string;
  summary?: string;
  href: string;
}) {
  const external = /^https?:\/\//.test(href);
  const className =
    "group flex flex-col gap-1 border-t border-line px-2 py-5 transition hover:bg-bg-elevated md:flex-row md:items-baseline md:gap-8 md:px-3";

  const body = (
    <>
      <time className="font-mono shrink-0 text-xs tracking-wide text-ink-muted md:w-28">
        {date}
      </time>
      <div className="min-w-0 flex-1">
        <p className="text-lg tracking-tight group-hover:text-accent">{title}</p>
        {summary ? (
          <p className="mt-1 text-sm text-ink-muted">{summary}</p>
        ) : null}
      </div>
      <span
        aria-hidden
        className="hidden text-ink-muted transition group-hover:translate-x-0.5 group-hover:text-accent md:inline"
      >
        →
      </span>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {body}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {body}
    </Link>
  );
}
