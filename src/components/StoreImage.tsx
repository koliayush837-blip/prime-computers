import Image, { type ImageProps } from "next/image";

/** Serve responsive, cacheable variants of our local, pre-optimized illustrative photos. */
export function StoreImage(props: ImageProps) {
  const hero = props.src === "/images/hero-laptop.webp";
  const width = Number(props.width || 600);
  const sizes =
    props.sizes ||
    (hero
      ? "(max-width: 620px) 100vw, 58vw"
      : width <= 260
        ? `${width}px`
        : width >= 850
          ? "(max-width: 620px) 100vw, 50vw"
          : "(max-width: 820px) 48vw, 26vw");
  return (
    <Image
      {...props}
      alt={props.alt}
      unoptimized={hero || props.unoptimized}
      sizes={sizes}
      loading={hero ? "eager" : props.loading || "lazy"}
    />
  );
}
