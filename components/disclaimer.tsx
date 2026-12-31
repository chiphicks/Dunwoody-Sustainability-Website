"use client";

import { usePathname } from "next/navigation";

/** The disclaimer in the footer. It shows on Home only. */
export function Disclaimer() {
  if (usePathname() !== "/") return null;
  return (
    <p>
      This site is for general information only and isn&apos;t legal, tax, financial or professional advice. Events, hours,
      prices, grants and laws can change, so please confirm details with the source before you rely on them. Business
      listings are personal recommendations, not guarantees. Links to other websites are provided for convenience and
      logos belong to those site owners.
    </p>
  );
}
