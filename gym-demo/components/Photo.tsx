import { img, srcSet } from "@/lib/img";

type Props = {
  id: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  width?: number;
};

export default function Photo({ id, alt, className = "", sizes = "100vw", priority, width = 1600 }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={img(id, width)}
      srcSet={srcSet(id)}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  );
}
