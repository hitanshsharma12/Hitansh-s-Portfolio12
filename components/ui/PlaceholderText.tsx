import { Fragment } from "react";

/**
 * Renders text and highlights any [placeholder] parts with a dashed accent
 * outline, so missing details are easy to spot before you go live.
 */
export default function PlaceholderText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g).filter(Boolean);

  return (
    <>
      {parts.map((part, i) =>
        /^\[[^\]]+\]$/.test(part) ? (
          <span key={i} className="placeholder-mark px-1" title="Placeholder: edit in data/site.ts">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
