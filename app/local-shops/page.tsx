import type { Metadata } from "next";
import { BandArt } from "@/components/band-art";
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
        Places to refill, reuse, thrift, go solar, buy native plants and create a more sustainable landscape
      </PageHeader>
      <div className="wrap section">
        {BUSINESS_SECTIONS.map(({ id, category, title }) => {
          const shops = allShops
            .filter((shop) => shop.category === category)
            .sort((a, b) => distance(a.city) - distance(b.city));
          return (
            <section key={id} id={id}>
              <h2>{title}</h2>
              {shops.length === 0 && <p className="empty">Nothing confirmed here yet.</p>}
              <ul className="cards">
                {shops.map((shop) => (
                  <Item
                    key={shop.id}
                    id={shop.id}
                    title={shop.title}
                    href={shop.website}
                    placeholder={shop.status === "placeholder"}
                    label={shop.city}
                    logo={shop.logo}
                    wrapLogo
                  >
                    <p>
                      <LinkedText text={shop.summary} links={shop.links} />
                    </p>
                    {shop.address && <p>{shop.address}</p>}
                  </Item>
                ))}
              </ul>
            </section>
          );
        })}
        <LastChecked items={allShops} />
      </div>
    </>
  );
}
