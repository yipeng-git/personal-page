export function PageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <header className="page-max page-pad pt-16 pb-10 md:pt-24 md:pb-14">
      <h1 className="font-display text-4xl tracking-tight md:text-5xl">
        {title}
      </h1>
      <p className="mt-4 max-w-xl text-lg text-ink-muted">{description}</p>
    </header>
  );
}

export function SectionHeader({
  title,
  en,
}: {
  title: string;
  en?: string;
}) {
  return (
    <div className="mb-2 flex items-baseline gap-3">
      <h2 className="font-display text-2xl tracking-tight md:text-3xl">
        {title}
      </h2>
      {en ? (
        <span className="text-sm tracking-wide text-ink-muted">{en}</span>
      ) : null}
    </div>
  );
}
