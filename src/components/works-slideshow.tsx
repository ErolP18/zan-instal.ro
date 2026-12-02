"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ProjectPhoto } from "@/data/projects";

type WorksSlideshowProps = {
  photos: ProjectPhoto[];
  /** Pauză între slide-uri; 0 = fără autoplay */
  autoplayMs?: number;
  className?: string;
  /** Prima imagine e LCP (true) sau e sub fold și se încarcă leneș (false). */
  eagerFirst?: boolean;
};

export function WorksSlideshow({
  photos,
  autoplayMs = 7000,
  className = "",
  eagerFirst = true,
}: WorksSlideshowProps) {
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = photos.length;

  const go = useCallback(
    (delta: number) => {
      setIndex((i) => (i + delta + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (!autoplayMs || hovering || count <= 1) return;
    const id = window.setInterval(() => go(1), autoplayMs);
    return () => window.clearInterval(id);
  }, [autoplayMs, hovering, count, go]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  if (count === 0) return null;

  return (
    <div
      className={`group/gallery ${className}`}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      role="region"
      aria-label="Galerie fotografii"
    >
      <div className="relative overflow-hidden rounded-2xl bg-[#eceae6]">
        <div
          className="relative aspect-[3/2] sm:aspect-[16/10] lg:aspect-[5/3]"
          onTouchStart={(e) => {
            touchX.current = e.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            const start = touchX.current;
            const end = e.changedTouches[0]?.clientX;
            touchX.current = null;
            if (start == null || end == null) return;
            const d = start - end;
            if (Math.abs(d) < 40) return;
            go(d > 0 ? 1 : -1);
          }}
        >
          {photos.map((photo, i) => (
            <div
              key={photo.src}
              className={`absolute inset-0 transition-opacity duration-[680ms] ease-in-out ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
              aria-hidden={i !== index}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1152px) 100vw, 1152px"
                loading={eagerFirst && i === 0 ? "eager" : "lazy"}
                fetchPriority={eagerFirst && i === 0 ? "high" : undefined}
                draggable={false}
              />
            </div>
          ))}
        </div>

        {count > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-paper/80 text-text shadow-sm backdrop-blur-sm transition hover:bg-paper sm:opacity-0 sm:group-hover/gallery:opacity-100"
              aria-label="Imaginea anterioară"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M14 6l-6 6 6 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-paper/80 text-text shadow-sm backdrop-blur-sm transition hover:bg-paper sm:opacity-0 sm:group-hover/gallery:opacity-100"
              aria-label="Imaginea următoare"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M10 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </>
        ) : null}
      </div>

      {count > 1 ? (
        <div className="mt-5 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="order-2 text-xs tabular-nums tracking-wide text-text-soft sm:order-1">
            {index + 1} — {count}
          </p>

          <ul className="order-1 flex flex-wrap justify-center gap-2 sm:order-2 sm:justify-end">
            {photos.map((photo, i) => (
              <li key={photo.src}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`relative block overflow-hidden rounded-md transition-all duration-300 ${
                    i === index
                      ? "ring-1 ring-text/25 ring-offset-2 ring-offset-bg"
                      : "opacity-55 hover:opacity-90"
                  }`}
                  aria-label={`Imagine ${i + 1}`}
                  aria-current={i === index}
                >
                  <span className="relative block h-12 w-[3.25rem] sm:h-14 sm:w-20">
                    <Image
                      src={photo.src}
                      alt=""
                      fill
                      className={`object-cover transition duration-300 ${
                        i === index ? "grayscale-0" : "grayscale-[25%]"
                      }`}
                      sizes="80px"
                    />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
