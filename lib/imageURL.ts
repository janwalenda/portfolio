import { client } from "@/sanity/lib/client";
import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";

const builder = createImageUrlBuilder(client);

export function imageURL(source: SanityImageSource) {
  return builder.image(source);
}
