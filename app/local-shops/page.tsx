import type { Metadata } from "next";
import { BandArt } from "@/components/band-art";
import { SectionArt } from "@/components/section-art";
import { SocialLinks } from "@/components/social-links";
import { Item, LastChecked, LinkedText, PageHeader } from "@/components/ui";
import { allShops, areaOf, site } from "@/lib/content";
import { BUSINESS_SECTIONS } from "@/lib/sections";

export const metadata: Metadata = { title: "Green Businesses" };

const AREAS = Object.keys(site.cities);
const distance = (city?: string) => (city ? AREAS.indexOf(areaOf(city) ?? "") : AREAS.length);

export default function GreenBusinesses() {
  return (
    <>
      <PageHeader title="Green Businesses" art={<BandArt scene="businesses" />}>
        Where to eat and drink more sustainably; Shop, refill, reuse and thrift; Create and maintain a more sustainable
        landscape; and Go solar
      </PageHeader>
      <div className="banded">
        {BUSINESS_SECTIONS.map(({ id, category, title }) => {
          const shops = allShops
            .filter((shop) => shop.category === category)
            .sort((a, b) => distance(a.city) - distance(b.city));
          return (
            <section key={id} id={id}>
              <header className="section-band">
                <div className="wrap">
                  <h2>{title}</h2>
                  <SectionArt id={id} />
                </div>
              </header>
              <div className="wrap">
                {shops.length === 0 && <p className="empty">Nothing confirmed here yet.</p>}
                <ul className="cards">
                  {shops.map((shop) => (
                    <Item
                      key={shop.id}
                      id={shop.id}
                      title={shop.title}
                      href={shop.website}
                      placeholder={shop.status === "placeholder"}
                      label={[shop.address, shop.city].filter(Boolean).join(", ")}
                      logo={shop.logo}
                      wrapLogo
                    >
                      <p>
                        <LinkedText text={shop.summary} links={shop.links} />
                      </p>
                      {(shop.facebook || shop.instagram) && (
                        <SocialLinks owner={shop.title} links={{ Facebook: shop.facebook, Instagram: shop.instagram }} />
                      )}
                    </Item>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
        <div className="wrap">
          <LastChecked items={allShops} />
        </div>
      </div>
    </>
  );
}
