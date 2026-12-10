"use client";

import Image from "next/image";
import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { Lightbox } from "./Lightbox";

export function ScreenshotGallery({
  screenshots,
  title,
}: {
  screenshots: string[];
  title: string;
}) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {screenshots.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(src)}
            aria-label={`Open ${title} screenshot ${i + 1}`}
            className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-bg-soft"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-contain p-2 transition duration-300 group-hover:scale-[1.02]"
            />
            <span
              aria-hidden="true"
              className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-md bg-bg/80 text-foreground opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100"
            >
              <Maximize2 size={14} />
            </span>
          </button>
        ))}
      </div>

      <Lightbox src={active} alt={`${title} screenshot`} onClose={() => setActive(null)} />
    </>
  );
}