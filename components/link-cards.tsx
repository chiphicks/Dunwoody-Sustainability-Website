import Image from "next/image";
import { SocialLinks } from "@/components/social-links";
import { ContentLink, LinkedText, PlaceholderTag } from "@/components/ui";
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

/** One card. Use "h4" under a smaller header. */
export function LinkCard({ link, headingLevel: Heading = "h3" }: { link: PageLink; headingLevel?: "h3" | "h4" }) {
  const { id, status, title, summary, url, links, logo, facebook, instagram, linkedin, youtube } = link;
  return (
    <li id={id} className={status === "placeholder" ? "item is-placeholder" : "item"}>
      {status === "placeholder" && <PlaceholderTag />}
      <div className="wrap-logo">
        {/* First, so the title and text wrap around it */}
        {logo && <Image className="item-logo" src={`/logos/${logo}`} alt="" width={132} height={72} />}
        <Heading>{url ? <ContentLink href={url}>{title}</ContentLink> : title}</Heading>
        <p>
          <LinkedText text={summary} links={links} />
        </p>
      </div>
      {(facebook || instagram || linkedin || youtube) && (
        <SocialLinks owner={title} links={{ Facebook: facebook, Instagram: instagram, LinkedIn: linkedin, YouTube: youtube }} />
      )}
    </li>
  );
}
