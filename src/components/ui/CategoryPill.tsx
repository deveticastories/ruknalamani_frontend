import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";

type CategoryPillProps = ComponentProps<"button"> & {
  icon: LucideIcon;
  isSelected: boolean;
};

export function CategoryPill({
  icon: Icon,
  isSelected,
  className = "",
  children,
  ...props
}: CategoryPillProps) {
  return (
    <button
      type="button"
      className={`flex h-[54px] shrink-0 scroll-mx-6 cursor-pointer items-center rounded-full border font-ui text-[13px] whitespace-nowrap transition-colors ${className} ${
        isSelected
          ? "border-[#0c2851] bg-[#0c2851] font-semibold text-white"
          : "border-gray-200/80 bg-white font-medium text-[#8c9097] last:text-gray-600 hover:text-[#0c2851]"
      }`}
      {...props}
    >
      <Icon aria-hidden className="size-6 shrink-0" />
      {children}
    </button>
  );
}
