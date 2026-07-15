"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type FacilityVideoCardProps = {
  title: string;
  text: string;
  src: string;
  poster: string;
};

export function FacilityVideoCard({ title, text, src, poster }: FacilityVideoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [loadVideo, setLoadVideo] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 768px)").matches;

    if (!desktop || prefersReducedMotion || !cardRef.current) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: "220px" }
    );

    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={cardRef} className="rounded-lg border border-white/10 bg-black/40 p-4">
      <div className="relative aspect-video overflow-hidden rounded-lg border border-gold-500/18 bg-black">
        <Image
          src={poster}
          alt={title}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
          className={`object-cover transition duration-500 ${loadVideo ? "opacity-0" : "opacity-85"}`}
        />
        {loadVideo ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={src}
            aria-label={title}
            autoPlay
            loop
            muted
            playsInline
            poster={poster}
            preload="metadata"
          />
        ) : null}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
      </div>
      <h3 className="mt-4 font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-stone-400">{text}</p>
    </div>
  );
}
