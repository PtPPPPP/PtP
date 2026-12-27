"use client";

import Image from "next/image";
import { useState } from "react";

type MediaImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  aspectRatio?: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
};

export function MediaImage({
  src,
  alt,
  width,
  height,
  sizes,
  aspectRatio = "16 / 10",
  className = "",
  imageClassName = "",
  priority = false,
}: MediaImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading",
  );

  const frameClass = ["media-frame", className].filter(Boolean).join(" ");
  const imgClass = ["media-frame__img", imageClassName]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={frameClass} style={{ aspectRatio }}>
      {status === "loading" ? (
        <span
          className="media-frame__skeleton skeleton-shimmer"
          aria-hidden="true"
        />
      ) : null}
      {status === "error" ? (
        <span className="media-frame__fallback" role="img" aria-label={alt}>
          <span>图片暂无法加载</span>
        </span>
      ) : (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          className={imgClass}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
        />
      )}
    </span>
  );
}
