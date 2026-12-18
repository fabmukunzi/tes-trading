import Image from "next/image";
import { ImageOff } from "lucide-react";
import type { Img } from "@/data/images";

/**
 * Photo block. Images are stock placeholders listed in data/images.ts;
 * swap them for real photography of the Kigali site when it exists.
 */
export function Photo({
  image,
  caption,
  tag,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
}: {
  image?: Img;
  caption?: string;
  tag?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <figure className={`group/photo relative isolate overflow-hidden rounded-[1.75rem] bg-sand-200 ${className}`}>
      {image ? (
        <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className="object-cover transition-transform duration-[900ms] ease-out group-hover/photo:scale-[1.04]" style={{ objectPosition: image.position }} />
      ) : (
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-xs text-ink-400">
          <ImageOff className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
          Photo to follow
        </span>
      )}
      {tag && <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-ink-950">{tag}</span>}
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3.5 pt-12 text-sm font-medium text-white">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
