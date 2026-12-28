"use client";

import { Fragment } from "react";
import { useRtl } from "@/i18n/LocaleProvider";

// The am:pm brand is always lowercase. Uppercase titles still set it in
// capitals in English ("AM:PM VERDE"), but on the Arabic pages it keeps its
// own case ("am:pm فيردي"), since the Arabic words around it have none.
const BRAND = /(am:pm)/;

export default function KeepCase({ text }: { text: string }) {
  const rtl = useRtl();
  const parts = text.split(BRAND);
  if (!rtl || parts.length === 1) return text;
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
