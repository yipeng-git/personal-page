import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "text";
  className?: string;
  external?: boolean;
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external,
}: Props) {
  const isExternal =
    external ?? (/^https?:\/\//.test(href) || href.startsWith("mailto:"));

  const base =
    "inline-flex items-center justify-center gap-2 text-[15px] leading-none transition duration-200 ease-out";

  const styles = {
    primary:
      "rounded-[6px] bg-accent px-5 py-3 font-medium text-accent-fg hover:brightness-95 active:translate-y-px",
    secondary:
      "rounded-[6px] border-[1.5px] border-accent/70 px-5 py-3 font-medium text-ink hover:bg-bg-elevated active:translate-y-px",
    text: "group font-medium text-ink underline-offset-4 hover:text-accent",
  }[variant];

  const content =
    variant === "text" ? (
      <>
        <span className="border-b border-transparent transition group-hover:border-accent">
          {children}
        </span>
        <span aria-hidden className="transition group-hover:translate-x-0.5">
          →
        </span>
      </>
    ) : (
      children
    );

  if (isExternal) {
    return (
      <a
        href={href}
        className={`${base} ${styles} ${className}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {content}
    </Link>
  );
}
