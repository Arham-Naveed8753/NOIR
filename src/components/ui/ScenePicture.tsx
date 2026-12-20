import { getImageProps } from "next/image";

interface ScenePictureProps {
  wide: string;
  tall: string;
  alt: string;
  /** Set on the picture that opens the page. */
  priority?: boolean;
}

/** A full-bleed still with a separate tall crop for phones. Only the one that fits is downloaded. */
export function ScenePicture({ wide, tall, alt, priority }: ScenePictureProps) {
  const common = {
    alt,
    sizes: "100vw",
    quality: 90,
    loading: priority ? ("eager" as const) : ("lazy" as const),
    fetchPriority: priority ? ("high" as const) : undefined,
  };
  const { srcSet: tallSet } = getImageProps({
    ...common,
    src: tall,
    width: 780,
    height: 1440,
  }).props;
  const { props } = getImageProps({ ...common, src: wide, width: 2880, height: 1620 });
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={tallSet} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt is in props */}
      <img {...props} className="n-fill" />
    </picture>
  );
}
