"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { GALLERY } from "@/lib/gallery";
import { IMG } from "@/lib/site";

const SLIDES = [...GALLERY, ...GALLERY, ...GALLERY];
const AUTOPLAY_MS = 4000;
const SLIDE_MS = 450;

export default function GalleryCarousel() {
  const count = GALLERY.length;
  const [index, setIndex] = useState(count);
  const [animate, setAnimate] = useState(true);
  const lastSlide = useRef(0);
  const paused = useRef(false);
  const swipeStart = useRef(null);

  function slide(direction) {
    const now = Date.now();
    if (now - lastSlide.current < SLIDE_MS + 30) return;
    lastSlide.current = now;
    setAnimate(true);
    setIndex((value) => value + direction);
  }

  useEffect(() => {
    if (index >= count && index < count * 2) return undefined;
    const timer = window.setTimeout(() => {
      setAnimate(false);
      setIndex((value) => (value >= count * 2 ? value - count : value < count ? value + count : value));
    }, SLIDE_MS + 20);
    return () => window.clearTimeout(timer);
  }, [index, count]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => {
      if (!paused.current && !document.hidden) slide(1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, []);

  function onPointerUp(event) {
    if (swipeStart.current === null) return;
    const delta = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(delta) > 40) slide(delta < 0 ? 1 : -1);
  }

  return (
    <div
      className="mn-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Performance photos"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") slide(-1);
        if (event.key === "ArrowRight") slide(1);
      }}
    >
      <div
        className="mn-carousel-viewport"
        onPointerDown={(event) => (swipeStart.current = event.clientX)}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (swipeStart.current = null)}
      >
        <div
          className={animate ? "mn-carousel-track" : "mn-carousel-track is-static"}
          style={{ "--index": index }}
        >
          {SLIDES.map((photo, position) => {
            const original = position >= count && position < count * 2;
            return (
              <img
                key={position}
                src={`${IMG}/${photo.file}`}
                alt={original ? photo.alt : ""}
                aria-hidden={original ? undefined : true}
                style={{ objectPosition: photo.pos }}
                loading={position >= count && position < count + 8 ? "eager" : "lazy"}
                fetchPriority="low"
                decoding="async"
                draggable="false"
              />
            );
          })}
        </div>
      </div>
      <button className="mn-carousel-btn is-prev" type="button" aria-label="Previous photo" onClick={() => slide(-1)}>
        <Icon file="chevron-prev.svg" w={14} h={14} />
      </button>
      <button className="mn-carousel-btn is-next" type="button" aria-label="Next photo" onClick={() => slide(1)}>
        <Icon file="chevron-next.svg" w={14} h={14} />
      </button>
    </div>
  );
}
