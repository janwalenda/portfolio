import "server-only";

// Querying with "sanityFetch" will keep content automatically updated
// Before using it, import and render "<SanityLive />" in your layout, see
// https://github.com/sanity-io/next-sanity#live-content-api for more information.
import { type ClientReturn } from "next-sanity";
import { defineLive } from "next-sanity/live";
import { connection } from "next/server";
import { client } from "./client";
import { token } from "./token";

const live = defineLive({
  client,
  serverToken: token,
  browserToken: token,
});

export const { SanityLive } = live;

/**
 * Fetches content via Sanity Live and returns the plain TypeGen result types.
 *
 * Since next-sanity 13, `sanityFetch` types every string in the result as a
 * `StegaString`, because strings may carry invisible stega markers for Visual
 * Editing while draft mode is enabled. The runtime values are unchanged; this
 * wrapper keeps the previous typing until the components are migrated to the
 * branded types (using `stegaClean()` wherever they compare strings).
 *
 * It also opts the calling route into request-time rendering, which replaces
 * the `fetchOptions: { revalidate: 0 }` option that next-sanity 13 removed, so
 * published content still shows up on the next request.
 */
export async function sanityFetch<const QueryString extends string>(
  options: Parameters<typeof live.sanityFetch<QueryString>>[0],
) {
  await connection();

  const result = await live.sanityFetch(options);

  return result as Omit<typeof result, "data"> & {
    data: ClientReturn<QueryString, unknown>;
  };
}
