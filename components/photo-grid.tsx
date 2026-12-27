"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";

type Photo = { id: string; title?: string; alt?: string; credit?: string; image: StaticImageData | null };

function Caption({ photo }: { photo: Photo }) {
  return (
    <figcaption>
      {photo.title ?? <span className="placeholder-tag">Placeholder: caption to come</span>}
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
