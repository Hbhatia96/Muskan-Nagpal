"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { GALLERY } from "@/lib/gallery";
import { IMG } from "@/lib/site";

export default function GalleryModal() {
  const dialogRef = useRef(null);
  const thumbsRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const count = GALLERY.length;
  const photo = GALLERY[current];

  useEffect(() => {
    const dialog = dialogRef.current;
    const onClose = () => setOpen(false);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    thumbsRef.current
      ?.querySelector('[aria-current="true"]')
      ?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  }, [current, open]);

  function openModal() {
    setOpen(true);
    dialogRef.current.showModal();
  }

  function close() {
    dialogRef.current.close();
  }

  function step(direction) {
    setCurrent((value) => (value + direction + count) % count);
  }

  return (
    <>
      <button className="mn-btn mn-btn-gallery" type="button" aria-haspopup="dialog" onClick={openModal}>
        <Icon file="gallery-grid.svg" w={14} h={14} />
        VIEW GALLERY
        <Icon file="arrow-gallery.svg" w={16} h={16} />
      </button>

      <dialog
        ref={dialogRef}
        className="mn-gallery-modal"
        aria-labelledby="mn-gallery-modal-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}
      >
        {open ? (
          <div className="mn-gm-panel">
            <header className="mn-gm-head">
              <div className="mn-gm-title">
                <span className="mn-heading-rule">
                  <span className="mn-rule-line" />
                  <Icon file="diamond.svg" w={8} h={8} />
                </span>
                <h2 id="mn-gallery-modal-title">GALLERY</h2>
                <span className="mn-heading-rule">
                  <Icon file="diamond.svg" w={8} h={8} />
                  <span className="mn-rule-line" />
                </span>
              </div>
              <button className="mn-gm-close" type="button" aria-label="Close gallery" onClick={close}>
                <svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true">
                  <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </header>

            <div className="mn-gm-body">
              <figure className="mn-gm-stage">
                <div className="mn-gm-viewer">
                  <img key={photo.file} src={`${IMG}/${photo.file}`} alt={photo.alt} />
                  <button className="mn-carousel-btn mn-gm-nav is-prev" type="button" aria-label="Previous photo" onClick={() => step(-1)}>
                    <Icon file="chevron-prev.svg" w={14} h={14} />
                  </button>
                  <button className="mn-carousel-btn mn-gm-nav is-next" type="button" aria-label="Next photo" onClick={() => step(1)}>
                    <Icon file="chevron-next.svg" w={14} h={14} />
                  </button>
                </div>
                <figcaption className="mn-gm-caption">
                  <span className="mn-gm-count">
                    {current + 1} / {count}
                  </span>
                  <span>{photo.alt}</span>
                </figcaption>
              </figure>

              <ul className="mn-gm-thumbs" ref={thumbsRef} aria-label="All photos">
                {GALLERY.map((item, index) => (
                  <li key={item.file}>
                    <button
                      type="button"
                      aria-current={index === current ? "true" : undefined}
                      aria-label={`Show photo ${index + 1}: ${item.alt}`}
                      onClick={() => setCurrent(index)}
                    >
                      <img src={`${IMG}/${item.file}`} alt="" decoding="async" fetchPriority="low" style={{ objectPosition: item.pos }} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
