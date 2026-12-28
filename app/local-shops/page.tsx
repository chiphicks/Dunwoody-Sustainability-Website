import type { Metadata } from "next";
import { BandArt } from "@/components/band-art";
import { ContentLink, Item, LastChecked, PageHeader, Source } from "@/components/ui";
import { allShops, areaOf, site } from "@/lib/content";

export const metadata: Metadata = { title: "Green Businesses" };

const CATEGORIES = [
  ["refillery", "Refilleries"],
  ["sustainable goods", "Sustainable goods"],
  ["secondhand", "Secondhand"],
  ["solar", "Solar"],
  ["regenerative landscaping", "Regenerative landscaping"],
  ["native plant nurseries", "Native plant nurseries"],
] as const;

const AREAS = Object.keys(site.cities);
const distance = (city?: string) => (city ? AREAS.indexOf(areaOf(city) ?? "") : AREAS.length);

export default function GreenBusinesses() {
  return (
    <>
      <PageHeader title="Green Businesses" art={<BandArt scene="businesses" />}>
        Places to refill, reuse, go solar, buy native plants and grow a greener yard, with the closest to Dunwoody first.
      </PageHeader>
      <div className="wrap section">
        {CATEGORIES.map(([category, title]) => {
          const shops = allShops
            .filter((shop) => shop.category === category)
            .sort((a, b) => distance(a.city) - distance(b.city));
          return (
            <section key={category}>
              <h2>{title}</h2>
              {shops.length === 0 && <p className="empty">Nothing confirmed here yet.</p>}
              <ul className="cards">
                {shops.map((shop) => (
                  <Item
                    key={shop.id}
                    id={shop.id}
                    title={shop.title}
                    placeholder={shop.status === "placeholder"}
                    label={shop.city}
                  >
                    <p>{shop.summary}</p>
                    {shop.address && <p>{shop.address}</p>}
                    {shop.website && (
                      <p>
                        <ContentLink href={shop.website}>Visit {shop.title}</ContentLink>
                      </p>
                    )}
                    <Source url={shop.sourceUrl} />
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
