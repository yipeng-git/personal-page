import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { labItems } from "@/content/lab";

export const metadata: Metadata = {
  title: "实验",
  description: "还没准备好叫「作品」的东西。",
};

export default function LabPage() {
  return (
    <>
      <PageHeader
        title="实验"
        description="还没准备好叫「作品」的东西。"
      />
      <div className="page-max page-pad pb-24">
        <ul>
          {labItems.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-2 border-t border-line py-5 md:flex-row md:items-baseline md:justify-between md:gap-8"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-lg tracking-tight md:text-xl">
                    {item.name}
                  </h2>
                  <StatusBadge status="LAB" />
                </div>
                <p className="mt-1 text-sm text-ink-muted md:text-[15px]">
                  {item.summary}
                </p>
              </div>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-sm text-accent hover:underline"
                >
                  打开 →
                </a>
              ) : null}
            </li>
          ))}
          <li className="border-t border-line" />
        </ul>
      </div>
    </>
  );
}
