import type { FaqItem } from "@/data/faq";

type FaqListProps = {
  items: FaqItem[];
};

export function FaqList({ items }: FaqListProps) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details
          key={item.question}
          className="group surface overflow-hidden [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-medium text-text marker:content-none">
            {item.question}
            <span
              className="shrink-0 text-text-soft transition group-open:rotate-45"
              aria-hidden
            >
              +
            </span>
          </summary>
          <div className="border-t border-border px-5 pb-4 pt-3 text-sm leading-relaxed text-text-soft">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
