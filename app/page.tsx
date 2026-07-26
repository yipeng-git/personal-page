import { Button } from "@/components/Button";
import { SectionHeader } from "@/components/PageHeader";
import { FeaturedWork, LogRow, WorkRow } from "@/components/WorkRow";
import { logs } from "@/content/logs";
import { now } from "@/content/now";
import { site } from "@/content/site";
import { activeWorks, featuredWork } from "@/content/works";

export default function HomePage() {
  return (
    <>
      <section className="page-max page-pad grid min-h-[calc(100dvh-4rem)] items-center gap-12 py-16 md:grid-cols-[1fr_1.05fr] md:gap-16 md:py-20">
        <div>
          <p className="animate-fade-up font-display text-4xl tracking-tight md:text-5xl lg:text-6xl">
            {site.brandZh}
          </p>
          <p className="animate-fade-up animate-delay-1 mt-2 text-lg text-ink-muted md:text-xl">
            {site.brandEn}
          </p>
          <h1 className="animate-fade-up animate-delay-2 mt-8 font-display text-3xl leading-[1.15] tracking-tight md:text-4xl lg:text-[2.75rem]">
            {site.headline}
          </h1>
          <p className="animate-fade-up animate-delay-3 mt-4 text-lg text-ink-muted">
            {site.supporting}
          </p>
          <div className="animate-fade-up animate-delay-4 mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <Button href={site.cta.primary.href}>{site.cta.primary.label}</Button>
            <Button href={site.cta.secondary.href} variant="secondary">
              {site.cta.secondary.label}
            </Button>
            <Button href={site.cta.text.href} variant="text" external>
              {site.cta.text.label}
            </Button>
          </div>
        </div>

        <div className="animate-fade-up animate-delay-2 relative">
          <div className="aspect-[5/4] overflow-hidden rounded-[6px] border border-line bg-bg-elevated md:aspect-[4/3]">
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 20%, color-mix(in oklab, var(--color-accent) 18%, transparent), transparent 45%), radial-gradient(circle at 80% 70%, color-mix(in oklab, var(--color-ink) 6%, transparent), transparent 40%)",
              }}
            />
            <div className="relative flex h-full flex-col justify-between p-7 md:p-10">
              <p className="font-mono text-xs tracking-[0.14em] text-ink-muted uppercase">
                Workshop · Build in public
              </p>
              <div>
                <p className="font-display text-3xl tracking-tight md:text-4xl">
                  从想法到能用的东西
                </p>
                <p className="mt-3 max-w-sm text-ink-muted">
                  作品是结果，过程是路上的记录。X 是直播，这里是节目单与回看。
                </p>
              </div>
              <p className="font-mono text-xs text-ink-muted">
                NOW · {now.updatedAt}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-max page-pad pb-8 md:pb-12">
        <SectionHeader title="作品" en="Selected works" />
        <FeaturedWork work={featuredWork} />
        <div>
          {activeWorks.map((work) => (
            <WorkRow key={work.id} work={work} />
          ))}
        </div>
        <div className="border-t border-line pt-6">
          <Button href="/works/" variant="text">
            全部作品
          </Button>
        </div>
      </section>

      <section className="page-max page-pad py-16 md:py-24">
        <SectionHeader title="过程" en="Latest process" />
        <div className="mt-6 rounded-[6px] border border-line bg-bg-elevated/60 px-5 py-5 md:px-6">
          <p className="font-mono text-xs tracking-[0.1em] text-ink-muted uppercase">
            NOW · 更新于 {now.updatedAt}
          </p>
          <p className="mt-2 text-[17px]">{now.text}</p>
        </div>
        <div className="mt-2">
          {logs.slice(0, 2).map((log) => (
            <LogRow key={log.date + log.title} {...log} />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-line pt-6">
          <Button href="/process/" variant="text">
            全部过程
          </Button>
          <a
            href={site.socials.x}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[15px] text-ink-muted hover:text-accent"
          >
            在 X 上看实时 →
          </a>
        </div>
      </section>
    </>
  );
}
