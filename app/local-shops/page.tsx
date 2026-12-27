import type { Metadata } from "next";
import { Item, PageHeader, Source } from "@/components/ui";
import { allShops, areaOf, site } from "@/lib/content";

export const metadata: Metadata = { title: "Sustainable Businesses" };

const CATEGORIES = [
  ["refillery", "Refilleries"],
  ["sustainable goods", "Sustainable goods"],
  ["secondhand", "Secondhand"],
  ["solar", "Solar"],
] as const;

const AREAS = Object.keys(site.cities);
const distance = (city?: string) => (city ? AREAS.indexOf(areaOf(city) ?? "") : AREAS.length);

export default function SustainableBusinesses() {
  return (
    <>
      <PageHeader title="Sustainable Businesses">
        Places to refill, reuse, buy better and go solar, with Dunwoody businesses listed first.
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
              <ul className="rows">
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
                        <a href={shop.website}>Visit {shop.title}</a>
                      </p>
                    )}
                    <Source url={shop.sourceUrl} checked={shop.lastChecked} />
                  </Item>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
