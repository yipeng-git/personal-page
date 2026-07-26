import Link from "next/link";
import { site } from "@/content/site";

export default function NotFound() {
  return (
    <div className="page-max page-pad flex min-h-[60dvh] flex-col items-start justify-center py-24">
      <p className="font-mono text-sm text-ink-muted">404</p>
      <h1 className="mt-3 font-display text-4xl tracking-tight">走错地方了</h1>
      <p className="mt-3 text-ink-muted">这页不存在，回 {site.brandZh} 首页看看。</p>
      <Link href="/" className="mt-8 text-accent hover:underline">
        回首页 →
      </Link>
    </div>
  );
}
