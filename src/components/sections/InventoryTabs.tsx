"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { CategoryPill } from "@/components/ui/CategoryPill";
import { inventory } from "@/data/inventory";
import { InventoryCard } from "./InventoryCard";

export function InventoryTabs() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (event: KeyboardEvent) => {
    const last = inventory.length - 1;
    const next = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    // The design places the tabs and card 24px right of centre.
    <div className="min-[1400px]:max-[1655px]:translate-x-6">
      {/* Scrolls sideways when the row does not fit. */}
      <div className="mt-8 overflow-x-auto py-1 [scrollbar-width:none] lg:mt-[47px]">
        <div
          role="tablist"
          aria-label="Spare parts categories"
          onKeyDown={handleKeyDown}
          className="mx-auto flex w-max gap-2 px-6"
        >
          {inventory.map(({ id, title, icon, tabClassName }, index) => {
            const isSelected = index === selected;
            return (
              <CategoryPill
                key={id}
                ref={(node) => {
                  tabs.current[index] = node;
                }}
                role="tab"
                id={`tab-${id}`}
                aria-selected={isSelected}
                aria-controls="inventory-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={(event) => {
                  setSelected(index);
                  event.currentTarget.scrollIntoView({
                    block: "nearest",
                    inline: "nearest",
                  });
                }}
                icon={icon}
                isSelected={isSelected}
                className={tabClassName}
              >
                {title}
              </CategoryPill>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-[1264px] px-6 lg:mt-[78px]">
        <InventoryCard category={inventory[selected]} />
      </div>
    </div>
  );
}
