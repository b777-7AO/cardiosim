import { asset } from "@/config/site";

/** AVIF with WebP fallback. `name` is the file stem inside /public/images. */
export function Picture({
  name,
  alt,
  width,
  height,
  eager = false,
  className,
  lightClassName = "",
  cutout = false,
}: {
  name: string;
  alt: string;
  width: number;
  height: number;
  eager?: boolean;
  className?: string;
  /** Extra classes for the white-studio version only (for example a blend mode). */
  lightClassName?: string;
  /**
   * The picture stands free on the page background. The dark theme then shows
   * `<name>-cutout` (same canvas, transparent background) instead of the
   * white-studio original.
   */
  cutout?: boolean;
}) {
  const variant = (stem: string, wrapper: string | undefined, cls: string | undefined) => (
    <picture className={wrapper}>
      <source srcSet={asset(`/images/${stem}.avif`)} type="image/avif" />
      <img
        src={asset(`/images/${stem}.webp`)}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={cls}
      />
    </picture>
  );
  if (!cutout) return variant(name, undefined, `${className ?? ""} ${lightClassName}`.trim() || undefined);
  return (
    <>
      {variant(name, "only-light", `${className ?? ""} ${lightClassName}`.trim() || undefined)}
      {variant(`${name}-cutout`, "only-dark", className)}
    </>
  );
}
