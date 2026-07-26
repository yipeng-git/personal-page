import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { PageHeader } from "@/components/PageHeader";
import { LogRow } from "@/components/WorkRow";
import { logs } from "@/content/logs";
import { now } from "@/content/now";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "过程",
  description: "Building in public — 决策、进度、未修整的中间态。",
};

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        title="过程"
        description="Building in public — 决策、进度、未修整的中间态。"
      />
      <div className="page-max page-pad space-y-16 pb-24">
        <section>
          <div className="rounded-[6px] border border-line bg-bg-elevated/70 px-5 py-6 md:px-7 md:py-7">
            <p className="font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
              NOW · 更新于 {now.updatedAt}
            </p>
            <p className="mt-3 max-w-2xl text-xl leading-relaxed md:text-2xl">
              {now.text}
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-tight">构建日志</h2>
          <div className="mt-4">
            {logs.map((log) => (
              <LogRow key={log.date + log.title} {...log} />
            ))}
            <div className="border-t border-line" />
          </div>
        </section>

        <section className="border-t border-line pt-12">
          <h2 className="font-display text-2xl tracking-tight">实时</h2>
          <p className="mt-3 max-w-xl text-ink-muted">
            过程的碎片、截图和碎碎念在 X 上。本站保留索引与回看。
          </p>
          <div className="mt-6">
            <Button href={site.socials.x} variant="secondary" external>
              在 X 上关注 {site.socials.xHandle}
            </Button>
          </div>
        </section>

        <section className="border-t border-line pt-12">
          <h2 className="font-display text-2xl tracking-tight">实验</h2>
          <p className="mt-3 text-ink-muted">
            还有一些没准备好叫「作品」的东西。
          </p>
          <div className="mt-5">
            <Link href="/lab/" className="text-accent hover:underline">
              去实验页 →
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
