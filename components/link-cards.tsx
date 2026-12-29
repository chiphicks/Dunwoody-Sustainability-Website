import { SocialLinks } from "@/components/social-links";
import { ContentLink, PlaceholderTag } from "@/components/ui";
import type { PageLink } from "@/lib/content";

/** Cards whose titles link to another website. */
export function LinkCards({ links }: { links: PageLink[] }) {
  return (
    <ul className="cards">
      {links.map((link) => (
        <LinkCard key={link.id} link={link} />
      ))}
    </ul>
  );
}

export function LinkCard({ link }: { link: PageLink }) {
  const { id, status, title, summary, url, facebook, instagram } = link;
  return (
    <li id={id} className={status === "placeholder" ? "item is-placeholder" : "item"}>
      {status === "placeholder" && <PlaceholderTag />}
      <h3>{url ? <ContentLink href={url}>{title}</ContentLink> : title}</h3>
      <p>{summary}</p>
      {(facebook || instagram) && <SocialLinks owner={title} links={{ Facebook: facebook, Instagram: instagram }} />}
    </li>
  );
}
