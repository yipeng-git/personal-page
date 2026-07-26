import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FeaturedWork, WorkRow } from "@/components/WorkRow";
import { activeWorks, featuredWork } from "@/content/works";

export const metadata: Metadata = {
  title: "作品",
  description: "从能打开、能下载的东西开始看。",
};

export default function WorksPage() {
  return (
    <>
      <PageHeader
        title="作品"
        description="从能打开、能下载的东西开始看。"
      />
      <div className="page-max page-pad pb-24">
        <FeaturedWork work={featuredWork} />
        <div className="mt-4">
          <p className="mb-2 text-sm tracking-wide text-ink-muted">也在推进</p>
          {activeWorks.map((work) => (
            <WorkRow key={work.id} work={work} />
          ))}
          <div className="border-t border-line" />
        </div>
      </div>
    </>
  );
}
