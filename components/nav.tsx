"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const PAGES = [
  ["/", "Home"],
  ["/learn", "Learn"],
  ["/events", "Events"],
  ["/get-involved", "Get Involved"],
  ["/local-shops", "Green Businesses"],
  ["/policy-and-grants", "Policy & Grants"],
  ["/news-and-stories", "News & Stories"],
  ["/gallery", "Gallery"],
  ["/about-me", "About Anne"],
] as const;

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label="Main">
      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="main-menu"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <ul id="main-menu" className={open ? "menu is-open" : "menu"}>
        {PAGES.map(([href, label]) => {
          const current = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href}>
              <Link href={href} aria-current={current ? "page" : undefined} onClick={() => setOpen(false)}>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
