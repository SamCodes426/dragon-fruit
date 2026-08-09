import Image, { type ImageProps } from "next/image";

import { cn } from "@/lib/utils";

type FarmImageProps = Omit<ImageProps, "src" | "alt"> & {
  src: string;
  alt: string;
  /** Wrapper classes; the image itself always fills the wrapper. */
  className?: string;
  imageClassName?: string;
  /** Slow drift, for hero and full-bleed panels only. */
  drift?: boolean;
  rounded?: boolean;
};

/**
 * The single image primitive for the site.
 *
 * Always renders a `fill` image inside an explicitly sized wrapper, which keeps
 * layout stable and lets each call site control the aspect ratio with classes.
 *
 * The current artwork in `public/images/` is SVG, which the Next image
 * optimizer intentionally refuses to process; those are served as-is. Swap in
 * JPEG/WebP photography and optimization kicks in automatically with no code
 * change.
 */
export function FarmImage({
  src,
  alt,
  className,
  imageClassName,
  drift = false,
  rounded = true,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 640px",
  ...props
}: FarmImageProps) {
  const isVectorPlaceholder = src.endsWith(".svg");

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-muted",
        rounded && "rounded-organic",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        unoptimized={isVectorPlaceholder}
        className={cn("object-cover", drift && "animate-drift", imageClassName)}
        {...props}
      />
    </div>
  );
}
