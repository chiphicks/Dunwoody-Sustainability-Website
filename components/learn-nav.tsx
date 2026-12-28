"use client";

import Link from "next/link";
import { useState } from "react";

type Entry = { id: string; title: string };

/**
 * Every Learn article, with the open article's sections under its name. It sits
 * beside the article on a computer and behind a button on smaller screens.
 */
export function LearnNav({ guides, current, sections }: { guides: Entry[]; current: string; sections: Entry[] }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav aria-label="Learn" className="learn-nav">
      <button type="button" aria-expanded={open} aria-controls="learn-menu" onClick={() => setOpen(!open)}>
        {open ? "Close topics" : "Topics and sections"}
      </button>
      <ul id="learn-menu" className={open ? "is-open" : undefined}>
        {guides.map(({ id, title }) => (
          <li key={id}>
            <Link href={`/learn/${id}`} aria-current={id === current ? "page" : undefined} onClick={close}>
              {title}
            </Link>
            {id === current && (
              <ul>
                {sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} onClick={close}>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
