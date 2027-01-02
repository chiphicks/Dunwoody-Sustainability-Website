import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import { BandArt } from "@/components/band-art";
import { PhotoGrid } from "@/components/photo-grid";
import { PageHeader } from "@/components/ui";
import { allPhotos } from "@/lib/content";

export const metadata: Metadata = { title: "Gallery" };

// Importing the file gives Next.js its width and height, so nothing is cropped.
async function loadPhoto(file: string): Promise<StaticImageData> {
  return (await import(`@/public/gallery/${file}`)).default;
}

export default async function Gallery() {
  const photos = await Promise.all(
    allPhotos.map(async ({ id, title, links, alt, credit, featured, file }) => ({
      id, title, links, alt, credit, featured,
      image: file ? await loadPhoto(file) : null,
    })),
  );

  return (
    <>
      <PageHeader title="Photo Gallery" art={<BandArt scene="gallery" />}>A collection of Anne&apos;s photos from recent sustainability events</PageHeader>
      <PhotoGrid photos={photos} />
    </>
  );
}
