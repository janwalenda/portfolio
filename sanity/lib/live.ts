import "server-only";

// Querying with "sanityFetch" will keep content automatically updated
// Before using it, import and render "<SanityLive />" in your layout, see
// https://github.com/sanity-io/next-sanity#live-content-api for more information.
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
 * Fetches content via Sanity Live with stega encoding disabled.
 *
 * Since next-sanity 13, `sanityFetch` also stega-encodes results fetched with
 * the `published` perspective while draft mode is enabled. The encoded strings
 * carry invisible characters that break string comparisons (e.g. technology
 * levels), page titles, meta tags and JSON-LD. Disabling stega keeps the
 * behavior from before the upgrade and returns the plain TypeGen result types.
 * Visual Editing overlays need stega; enabling them requires `stegaClean()`
 * wherever strings are compared or used outside rendered text.
 *
 * It also opts the calling route into request-time rendering, which replaces
 * the `fetchOptions: { revalidate: 0 }` option that next-sanity 13 removed, so
 * published content still shows up on the next request.
 */
export async function sanityFetch<const QueryString extends string>(
  options: Omit<Parameters<typeof live.sanityFetch<QueryString>>[0], "stega">,
) {
  await connection();

  return live.sanityFetch({ ...options, stega: false });
}
