import Link from "next/link";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="page-max page-pad grid gap-8 py-14 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="font-display text-2xl tracking-tight">
            {site.brandZh}
            <span className="ml-2 text-base text-ink-muted">{site.brandEn}</span>
          </p>
          <p className="mt-2 text-ink-muted">{site.headline}</p>
          <p className="mt-1 text-sm text-ink-muted">{site.supporting}</p>
        </div>
        <div className="flex flex-col gap-3 text-[15px] md:items-end">
          <a
            href={site.socials.x}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            X {site.socials.xHandle}
          </a>
          <a
            href={site.socials.xhs}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            {site.socials.xhsLabel}
          </a>
          <a
            href={site.socials.pasteIt}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            Paste It!
          </a>
          <div className="mt-4 flex gap-5 text-sm text-ink-muted">
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-ink">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="page-max page-pad border-t border-line py-5 text-sm text-ink-muted">
        © {site.brandZh}
      </div>
    </footer>
  );
}
