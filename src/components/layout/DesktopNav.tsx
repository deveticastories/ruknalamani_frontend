"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { mainNav } from "@/data/navigation";
import { useSelectedNav } from "@/hooks/useSelectedNav";

export function DesktopNav() {
  const selectedHref = useSelectedNav();
  const selected = mainNav.findIndex(({ href }) => href === selectedHref);
  const [hovered, setHovered] = useState<number | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const target = hovered ?? selected;

  useLayoutEffect(() => {
    const list = listRef.current;
    const line = lineRef.current;
    if (!list || !line) return;

    const moveLine = (animate: boolean) => {
      const item = list.children[target] as HTMLElement;
      if (!item.offsetWidth) return; // Hidden below the lg breakpoint.

      const left = item.offsetLeft;
      const right = list.offsetWidth - left - item.offsetWidth;
      const isPlaced = line.style.left !== "";
      const movesRight = left > parseFloat(line.style.left);

      // The leading edge moves faster than the trailing one, so the line
      // stretches like a droplet and then settles.
      const ease = "cubic-bezier(0.3, 1.25, 0.5, 1)";
      line.style.transition =
        animate && isPlaced
          ? `left ${movesRight ? 520 : 280}ms ${ease}, right ${movesRight ? 280 : 520}ms ${ease}`
          : "none";
      line.style.left = `${left}px`;
      line.style.right = `${right}px`;
      line.style.opacity = "1";
    };

    moveLine(true);

    // Realign when fonts load or the layout changes. The observer always
    // fires once on start, which is skipped to keep the animation above.
    let isFirstCall = true;
    const observer = new ResizeObserver(() => {
      if (!isFirstCall) moveLine(false);
      isFirstCall = false;
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, [target, selected]);

  return (
    <nav
      aria-label="Main"
      className="relative hidden lg:-mt-[2.5px] lg:block xl:mr-5"
    >
      <span
        ref={lineRef}
        aria-hidden
        className="absolute top-[19px] h-1.5 rounded-[1px] bg-brand opacity-0 motion-reduce:transition-none!"
      />
      <ul
        ref={listRef}
        onPointerLeave={() => setHovered(null)}
        onBlur={() => setHovered(null)}
        className="flex gap-8 text-center font-heading text-[15px] leading-[0.9] tracking-[-0.04em] text-white"
      >
        {mainNav.map(({ label, href, width }, index) => (
          <li key={label} style={{ minWidth: width }}>
            <Link
              href={href}
              aria-current={index === selected ? "location" : undefined}
              onPointerEnter={() => setHovered(index)}
              onFocus={() => setHovered(index)}
              className={`relative -mx-[15px] -my-[13px] block px-[15px] py-[13px] transition-colors hover:text-brand focus-visible:text-brand ${
                index === selected ? "font-semibold" : "font-light"
              }`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
