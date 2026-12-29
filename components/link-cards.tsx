import Image from "next/image";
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
  const { id, status, title, summary, url, logo, facebook, instagram, linkedin } = link;
  return (
    <li id={id} className={status === "placeholder" ? "item is-placeholder" : "item"}>
      {status === "placeholder" && <PlaceholderTag />}
      <div className="item-head">
        <h3>{url ? <ContentLink href={url}>{title}</ContentLink> : title}</h3>
        {logo && <Image className="item-logo" src={`/logos/${logo}`} alt="" width={132} height={72} />}
      </div>
      <p>{summary}</p>
      {(facebook || instagram || linkedin) && (
        <SocialLinks owner={title} links={{ Facebook: facebook, Instagram: instagram, LinkedIn: linkedin }} />
      )}
    </li>
  );
}
