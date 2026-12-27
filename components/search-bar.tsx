import Form from "next/form";

export function SearchBar() {
  return (
    <Form action="/search" role="search" className="search">
      <label htmlFor="site-search" className="visually-hidden">
        Search this site
      </label>
      <input id="site-search" type="search" name="q" placeholder="Search" maxLength={100} required />
      <button type="submit">Search</button>
    </Form>
  );
}
