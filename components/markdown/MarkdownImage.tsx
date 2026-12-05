import NextImage from "next/image";

/** Sanity CDN asset URLs end in `-<width>x<height>.<ext>`. */
const sanityAssetPattern =
  /^https:\/\/cdn\.sanity\.io\/images\/.+-(\d+)x(\d+)\.[a-z]+(?:\?.*)?$/i;

/**
 * Image from a Markdown `![alt](src "title")`. Images uploaded to Sanity go
 * through `next/image`; other hosts fall back to a plain, lazy-loaded `<img>`.
 * The optional title is shown as a caption.
 */
export default function MarkdownImage({
  src,
  alt,
  title,
}: {
  src?: string;
  alt?: string;
  title?: string;
}) {
  if (!src) return null;

  const match = sanityAssetPattern.exec(src);

  return (
    <figure className="my-6">
      {match ? (
        <NextImage
          src={src}
          alt={alt ?? ""}
          width={Number(match[1])}
          height={Number(match[2])}
          sizes="(min-width: 1024px) 64rem, 100vw"
          className="h-auto w-full"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- external hosts are not configured for next/image
        <img
          src={src}
          alt={alt ?? ""}
          loading="lazy"
          className="h-auto w-full"
        />
      )}
      {title && (
        <figcaption className="mt-2 text-center text-sm text-base-content/70">
          {title}
        </figcaption>
      )}
    </figure>
  );
}
