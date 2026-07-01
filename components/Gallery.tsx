"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-gray-100 bg-gray-50">
        <Image
          src={images[active]}
          alt={`${title} – ảnh ${active + 1}`}
          fill
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover"
          priority
        />
      </div>

      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
          {images.map((img, i) => (
            <button
              key={img}
              onClick={() => setActive(i)}
              className={cn(
                "relative aspect-[3/2] overflow-hidden rounded-lg border-2 transition-colors",
                active === i ? "border-brand-600" : "border-transparent hover:border-gray-200"
              )}
            >
              <Image
                src={img}
                alt={`thumbnail ${i + 1}`}
                fill
                sizes="20vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
