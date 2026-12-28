import { Fragment } from "react";

// The am:pm brand is always lowercase. Uppercase titles still set it in
// capitals in English ("AM:PM VERDE"), but next to Arabic script it keeps
// its own case ("am:pm فيردي"), since the Arabic words have no capitals.
const BRAND = /(am:pm(?=\s*[\u0600-\u06FF]))/;

export default function KeepCase({ text }: { text: string }) {
  const parts = text.split(BRAND);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 ? (
      <span key={i} className="normal-case">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
