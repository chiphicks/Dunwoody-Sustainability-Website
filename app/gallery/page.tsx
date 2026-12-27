import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import { PageHeader } from "@/components/ui";
import { allPhotos } from "@/lib/content";

export const metadata: Metadata = { title: "Gallery" };

// Importing the file gives Next.js its width and height, so nothing is cropped.
async function loadPhoto(file: string): Promise<StaticImageData> {
  return (await import(`@/public/gallery/${file}`)).default;
}

export default async function Gallery() {
  const photos = await Promise.all(
    allPhotos.map(async (photo) => ({ ...photo, image: photo.file ? await loadPhoto(photo.file) : null })),
  );

  return (
    <>
      <PageHeader title="Gallery">Photos from the community, shared with permission.</PageHeader>
      <ul className="wrap section photos">
        {photos.map((photo) => (
          <li key={photo.id}>
            <figure>
              {photo.image ? (
                <Image src={photo.image} alt={photo.alt ?? ""} sizes="(max-width: 640px) 100vw, 360px" />
              ) : (
                <div className="frame">
                  <p className="placeholder-tag">Placeholder, photo to come</p>
                </div>
              )}
              <figcaption>
                {photo.title ?? <span className="placeholder-tag">Placeholder: caption to come</span>}
                {photo.credit && <span> Photo: {photo.credit}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </>
  );
}
