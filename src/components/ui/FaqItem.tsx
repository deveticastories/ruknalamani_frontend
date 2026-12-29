import { Minus, Plus } from "lucide-react";
import type { Faq } from "@/data/faqs";

type FaqItemProps = Faq & { defaultOpen?: boolean };

export function FaqItem({
  question,
  answer,
  defaultOpen = false,
}: FaqItemProps) {
  return (
    <details
      open={defaultOpen}
      className="group outline-[#1b1139] has-[summary:focus-visible]:outline-2 rounded-[5px] bg-white shadow-[0_24.56px_32.74px_-14.73px_#95959540]"
    >
      <summary className="flex min-h-[100px] cursor-pointer list-none items-center gap-3 py-5 pr-5 pl-4 outline-none sm:gap-7 sm:pr-7 sm:pl-8 [&::-webkit-details-marker]:hidden">
        <span aria-hidden className="flex w-8 shrink-0 justify-center">
          <Plus
            strokeWidth={2.5}
            className="size-[26px] text-[#1b1139] group-open:hidden"
          />
          <Minus
            strokeWidth={2.25}
            className="hidden size-8 text-[#75caaa] group-open:block"
          />
        </span>
        <h3 className="text-lg leading-[1.3] font-semibold text-[#1b1139]/88">
          {question}
        </h3>
      </summary>
      <p className="-mt-3 max-w-[504px] pr-5 pb-[31px] pl-[60px] leading-[1.51] tracking-[0.1px] text-[#363049]/70 sm:pr-7 sm:pl-[92px]">
        {answer}
      </p>
    </details>
  );
}
