import Image, { type ImageProps } from "next/image";
import { MEDIA, type MediaKey } from "@/config/media";
import { cn } from "@/lib/utils";

type Props = Omit<ImageProps, "src" | "alt" | "fill" | "sizes"> & {
  media: MediaKey;
  sizes: string;
  decorative?: boolean;
};

export function MediaImage({ media, className, decorative, ...props }: Props) {
  const m = MEDIA[media];
  return (
    <Image
      src={m.src}
      alt={decorative ? "" : m.alt}
      fill
      placeholder="blur"
      blurDataURL={m.blur}
      className={cn("object-cover", className)}
      {...props}
    />
  );
}
