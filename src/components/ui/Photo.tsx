import Image from "next/image";
import { site } from "@/content/site";

type Props = { grayscale?: boolean; decorative?: boolean; eager?: boolean; sizes?: string };

/** Priyanshi's portrait, cropped to fill its parent (parent sets size + radius). */
export function Photo({ grayscale, decorative, eager, sizes = "400px" }: Props) {
  return (
    <Image
      src={site.photo.src}
      alt={decorative ? "" : site.photo.alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className={`object-cover object-[50%_25%] ${grayscale ? "grayscale" : ""}`}
    />
  );
}
