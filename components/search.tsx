import Form from "next/form";
import Link from "next/link";

/** The magnifying glass at the top of every page. It opens the Search page. */
export function SearchIcon() {
  return (
    <Link href="/search" className="search-icon" aria-label="Search">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="7" />
        <path d="M15.8 15.8 21 21" />
      </svg>
    </Link>
  );
}

/** The box on the Search page. The cursor starts in it, unless there are results to read. */
export function SearchBox({ query }: { query: string }) {
  return (
    <Form action="/search" role="search" className="search">
      <label htmlFor="site-search" className="visually-hidden">
        Search this site
      </label>
      <input
        key={query}
        id="site-search"
        type="search"
        name="q"
        placeholder="Search"
        defaultValue={query}
        maxLength={100}
        required
        autoFocus={!query}
      />
      <button type="submit">Search</button>
    </Form>
  );
}
