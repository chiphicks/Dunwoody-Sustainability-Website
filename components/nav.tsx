"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type FocusEvent, type KeyboardEvent } from "react";

export type NavPage = { href: string; label: string; menu?: { href: string; label: string }[] };

// The same width as the menu's breakpoint in globals.css.
const isSmallScreen = () => window.matchMedia("(max-width: 64rem)").matches;

/**
 * The main menu. A tab is always a link to its page. Some also have an arrow
 * button that opens a drop-down, which a mouse can open just by pointing.
 */
export function Nav({ pages }: { pages: NavPage[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<{ href: string; byMouse: boolean } | null>(null);

  const closeAll = () => {
    setOpen(false);
    setDropdown(null);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLLIElement>) => {
    if (event.key !== "Escape" || !dropdown) return;
    setDropdown(null);
    event.currentTarget.querySelector("button")?.focus();
  };
  const onBlur = (event: FocusEvent<HTMLLIElement>) => {
    if (!isSmallScreen() && !event.currentTarget.contains(event.relatedTarget)) setDropdown(null);
  };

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
        {pages.map(({ href, label, menu }) => {
          const current = href === "/" ? pathname === "/" : pathname.startsWith(href);
          const tab = (
            <Link href={href} aria-current={current ? "page" : undefined} onClick={closeAll}>
              {label}
            </Link>
          );
          if (!menu) return <li key={href}>{tab}</li>;

          const expanded = dropdown?.href === href;
          const menuId = `menu${href.replaceAll("/", "-")}`;
          return (
            <li
              key={href}
              className="has-dropdown"
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse" && !isSmallScreen()) setDropdown({ href, byMouse: true });
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse" && !isSmallScreen()) setDropdown(null);
              }}
              onKeyDown={onKeyDown}
              onBlur={onBlur}
            >
              {tab}
              <button
                type="button"
                className="dropdown-button"
                aria-expanded={expanded}
                aria-controls={menuId}
                aria-label={`${label} menu`}
                // Pointing has already opened it, so the first click keeps it open.
                onClick={() => setDropdown(expanded && !dropdown.byMouse ? null : { href, byMouse: false })}
              >
                <svg viewBox="0 0 12 8" aria-hidden="true">
                  <path d="M1.5 1.5 6 6l4.5-4.5" />
                </svg>
              </button>
              <ul id={menuId} className={expanded ? "dropdown is-open" : "dropdown"}>
                {menu.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} aria-current={item.href === pathname ? "page" : undefined} onClick={closeAll}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
