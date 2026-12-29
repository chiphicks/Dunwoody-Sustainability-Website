"use client";

import Image, { type StaticImageData } from "next/image";
import { Fragment, useRef, useState } from "react";
import { ContentLink } from "@/components/ui";
import type { CaptionLink } from "@/lib/content";

type Photo = { id: string; title?: string; links?: CaptionLink[]; alt?: string; credit?: string; image: StaticImageData | null };

/** The caption, with the first mention of each linked name turned into a link. */
function captionParts(title: string, links: CaptionLink[]) {
  const found = links
    .map((link) => ({ ...link, start: title.indexOf(link.text) }))
    .sort((a, b) => a.start - b.start);
  return found.map(({ text, url, start }, i) => {
    const previous = found[i - 1];
    return (
      <Fragment key={url}>
        {title.slice(previous ? previous.start + previous.text.length : 0, start)}
        <ContentLink href={url}>{text}</ContentLink>
        {i === found.length - 1 && title.slice(start + text.length)}
      </Fragment>
    );
  });
}

function Caption({ photo }: { photo: Photo }) {
  return (
    <figcaption>
      {photo.title ? (photo.links?.length ? captionParts(photo.title, photo.links) : photo.title) : <span className="placeholder-tag">Placeholder: caption to come</span>}
      {photo.credit && <span> Photo: {photo.credit}</span>}
    </figcaption>
  );
}

/** The gallery. Choosing a photo opens it larger, with buttons to move between photos. */
export function PhotoGrid({ photos }: { photos: Photo[] }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  const viewable = photos.filter((photo) => photo.image);
  const index = viewable.findIndex((photo) => photo.id === openId);
  const current = viewable[index];
  const move = (step: number) => setOpenId(viewable[(index + step + viewable.length) % viewable.length].id);

  return (
    <>
      <ul className="wrap section photos">
        {photos.map((photo) => (
          <li key={photo.id}>
            <figure>
              {photo.image ? (
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`View larger: ${photo.alt}`}
                  onClick={() => {
                    setOpenId(photo.id);
                    viewer.current?.showModal();
                  }}
                >
                  <Image src={photo.image} alt="" sizes="(max-width: 640px) 100vw, 360px" />
                </button>
              ) : (
                <div className="frame">
                  <p className="placeholder-tag">Placeholder, photo to come</p>
                </div>
              )}
              <Caption photo={photo} />
            </figure>
          </li>
        ))}
      </ul>
      <dialog
        ref={viewer}
        className="viewer"
        aria-label="Photo viewer"
        onClose={() => setOpenId(null)}
        onClick={(event) => event.target === event.currentTarget && viewer.current?.close()}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
      >
        {current?.image && (
          <div>
            <figure>
              <Image key={current.id} src={current.image} alt={current.alt ?? ""} sizes="100vw" placeholder="blur" />
              <Caption photo={current} />
            </figure>
            <p className="viewer-buttons">
              <button type="button" onClick={() => move(-1)}>
                Previous
              </button>
              <button type="button" onClick={() => move(1)}>
                Next
              </button>
              <button type="button" onClick={() => viewer.current?.close()}>
                Close
              </button>
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}
