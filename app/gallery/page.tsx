import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/ui";
import { allPhotos } from "@/lib/content";

export const metadata: Metadata = { title: "Gallery" };

export default function Gallery() {
  return (
    <>
      <PageHeader title="Gallery">Photos from the community, shared with permission.</PageHeader>
      <ul className="wrap section photos">
        {allPhotos.map((photo) => (
          <li key={photo.id}>
            <figure>
              <div className="frame">
                {photo.file ? (
                  <Image
                    src={`/gallery/${photo.file}`}
                    alt={photo.alt ?? ""}
                    fill
                    sizes="(max-width: 640px) 100vw, 360px"
                  />
                ) : (
                  <p className="placeholder-tag">Placeholder, photo to come</p>
                )}
              </div>
              <figcaption>
                {photo.title}
                {photo.credit && <span> Photo: {photo.credit}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </>
  );
}
