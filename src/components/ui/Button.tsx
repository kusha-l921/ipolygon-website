import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

const styles = {
  primary: "bg-accent text-white hover:-translate-y-0.5 hover:bg-accent-hover",
  outline: "border border-cream/30 text-cream hover:border-cream hover:bg-paper/10",
  white: "bg-white text-navy-deep hover:bg-cream",
  light: "border border-[#d4dae6] bg-card text-ink hover:border-accent hover:text-accent",
  dark: "bg-navy-deep text-cream hover:bg-accent",
};

export const buttonClass = (variant: keyof typeof styles = "primary") =>
  `group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium whitespace-nowrap transition-[color,background-color,border-color,translate] duration-200 ${styles[variant]}`;

export function Arrow() {
  return (
    <ArrowRight
      aria-hidden
      size={17}
      className="transition-transform duration-300 ease-out-soft group-hover:translate-x-1"
    />
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof styles;
  arrow?: boolean;
}) {
  const content = (
    <>
      {children}
      {arrow && <Arrow />}
    </>
  );
  // In-page links stay plain anchors so Lenis can glide to them.
  return href.startsWith("#") ? (
    <a href={href} className={buttonClass(variant)}>
      {content}
    </a>
  ) : (
    <Link href={href} className={buttonClass(variant)}>
      {content}
    </Link>
  );
}
