"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export function Lightbox({
  src,
  alt,
  onClose,
}: {
  src: string | null;
  alt: string;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // Keep the latest onClose in a ref, so the effect below only runs when the image changes
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!src) return;

    // Remember what was focused (the screenshot button), so focus can return to it
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onCloseRef.current();
    }
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [src]);

  if (!src) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={() => onCloseRef.current()}
      className="fixed inset-0 z-[100] grid place-items-center bg-bg/95 p-4 backdrop-blur-md"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={() => onCloseRef.current()}
        aria-label="Close image"
        className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-surface/80 text-foreground transition hover:border-accent/40 hover:text-accent sm:right-6 sm:top-6"
      >
        <X size={20} aria-hidden="true" />
      </button>

      <div
        className="relative max-h-[90vh] max-w-[95vw]"
        onClick={(event) => event.stopPropagation()}
      >
        <Image
          src={src}
          alt={alt}
          width={1920}
          height={1080}
          className="h-auto max-h-[90vh] w-auto max-w-[95vw] rounded-xl object-contain shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
        />
      </div>
    </div>
  );
}