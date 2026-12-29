import Link from "next/link";
import { quoteLink } from "@/data/navigation";

type QuoteButtonProps = { className?: string; onClick?: () => void };

export function QuoteButton({ className = "", onClick }: QuoteButtonProps) {
  return (
    <Link
      href={quoteLink.href}
      onClick={onClick}
      className={`h-11 w-[135px] items-center justify-center rounded-[20px] bg-brand font-display text-lg leading-[0.9] tracking-[-0.04em] text-white transition-colors hover:bg-red-700 ${className}`}
    >
      {quoteLink.label}
    </Link>
  );
}
