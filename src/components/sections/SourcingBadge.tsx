function GlobeIcon() {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      stroke="url(#globe-gradient)"
      strokeWidth="13"
      aria-hidden
      className="size-[37px] shrink-0"
    >
      <defs>
        <linearGradient
          id="globe-gradient"
          gradientUnits="userSpaceOnUse"
          x1="110"
          y1="0"
          x2="110"
          y2="220"
        >
          <stop className="[stop-color:var(--color-red-200)]" />
          <stop offset="1" className="[stop-color:var(--color-red-600)]" />
        </linearGradient>
      </defs>
      <circle cx="110" cy="110" r="102.5" strokeWidth="15" />
      <ellipse cx="110" cy="110" rx="49" ry="102" />
      <path d="M110 8V212M8 110H212M40 36Q110 108 180 36M40 184Q110 112 180 184" />
    </svg>
  );
}

/** "Global Sourcing Network" card that overlaps the About photo. */
export function SourcingBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex h-[105px] w-[185px] items-center gap-[8.5px] rounded bg-gray-900 pl-[17px] shadow-[0_16px_20px_-6px_rgb(0_0_0/0.17),0_0_0_5px_white] ${className}`}
    >
      <GlobeIcon />
      <p className="font-heading text-[21px] leading-none font-bold tracking-[-0.01em] text-red-500">
        GLOBAL
        <span className="mt-px block pl-[2px] font-sans text-[8.5px] leading-[10px] font-semibold tracking-[0.105em] text-white">
          SOURCING NETWORK
        </span>
      </p>
    </div>
  );
}
