import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "关于",
  description: "关于一磅AI / 1Pound AI。",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title="关于一磅" description="只称品牌，公开过程，不写履历墙。" />
      <div className="page-pad read-max space-y-14 pb-24">
        <section>
          <h2 className="font-display text-2xl tracking-tight">品牌</h2>
          <p className="mt-4 text-lg leading-relaxed">
            <span className="font-medium">{site.brandZh}</span>
            <span className="text-ink-muted"> / {site.brandEn}</span>
          </p>
          <p className="mt-3 text-ink-muted">
            谐音「一胖」——想做有分量的事，而不是轻飘的口号。对外只使用品牌名，不出现真名。
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-tight">在做什么</h2>
          <p className="mt-4 leading-relaxed text-ink-muted">
            <strong className="font-medium text-ink">Build in public</strong>
            ：做真正在用的产品与工具，并把过程写清楚。从 0 到 1，一直在路上。
          </p>
          <p className="mt-4 leading-relaxed text-ink-muted">
            背景轻提一句：伯克利研究生 · 大厂后端出身 · 项目经理。用来建立信任，不是简历时间线。
          </p>
          <p className="mt-4 leading-relaxed text-ink-muted">
            长期方向是独立产品与持续投资，推进个人的{" "}
            <strong className="font-medium text-ink">FIRE 计划</strong>
            ——财务独立、更自由地选择时间。这里不卖理财课，只把它当作坐标。
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-tight">三端分工</h2>
          <ul className="mt-4 space-y-3 text-ink-muted">
            <li>
              <span className="text-ink">官网</span> — 作品与过程（长期资产）
            </li>
            <li>
              <span className="text-ink">X</span> — 实时碎片与 Build in Public
            </li>
            <li>
              <span className="text-ink">小红书</span> — AI 前沿冲浪，提高生产力
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-tight">不做什么</h2>
          <ul className="mt-4 space-y-2 text-ink-muted">
            <li>不写雇主业务与公司内部系统</li>
            <li>不公开私有 memory / 密钥 / 内网路径</li>
            <li>不贩卖焦虑，不做空壳人设课设</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-tight">找到一磅</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a
                href={site.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                X {site.socials.xHandle}
              </a>
            </li>
            <li>
              <a
                href={site.socials.xhs}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                小红书 · 一磅AI
              </a>
            </li>
            <li>
              <a
                href={site.socials.pasteIt}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                Paste It!
              </a>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
