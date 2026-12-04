import { getImageProps } from "next/image";
import type { AssetManifestEntry } from "@/config/assets";

interface ArtDirectedImageProps {
  desktop: AssetManifestEntry;
  mobile: AssetManifestEntry;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/**
 * Art-directed responsive <picture> powered by Next.js getImageProps.
 * Delivers portrait-cropped assets below 768px and landscape assets at 768px+,
 * applying per-asset focal point (`objectFit` & `objectPosition`) via CSS custom properties.
 */
export function ArtDirectedImage({
  desktop,
  mobile,
  sizes,
  priority = false,
  className = "",
}: ArtDirectedImageProps) {
  const common = {
    alt: desktop.alt,
    sizes,
    priority,
  };

  const {
    props: { srcSet: mobileSrcSet },
  } = getImageProps({
    ...common,
    src: mobile.src,
    width: mobile.width,
    height: mobile.height,
  });

  const {
    props: { ...desktopImgProps },
  } = getImageProps({
    ...common,
    src: desktop.src,
    width: desktop.width,
    height: desktop.height,
  });

  return (
    <picture
      className="block h-full w-full"
      style={
        {
          "--img-pos-mobile": mobile.objectPosition,
          "--img-pos-desktop": desktop.objectPosition,
        } as React.CSSProperties
      }
    >
      <source media="(max-width: 767px)" srcSet={mobileSrcSet} />
      <img
        {...desktopImgProps}
        alt={desktop.alt}
        className={`h-full w-full object-cover object-[var(--img-pos-mobile)] md:object-[var(--img-pos-desktop)] ${className}`}
      />
    </picture>
  );
}
