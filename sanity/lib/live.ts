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
 * While draft mode is enabled, `sanityFetch` stega-encodes its results. The
 * encoded strings carry invisible characters that break string comparisons
 * (e.g. technology levels), page titles, meta tags and JSON-LD. Disabling stega
 * avoids that and returns the plain TypeGen result types. Visual Editing
 * overlays need stega; enabling them requires `stegaClean()` wherever strings
 * are compared or used outside rendered text.
 *
 * Callers should not pass `perspective`: next-sanity then fetches published
 * content for visitors and the perspective chosen in the Studio (drafts by
 * default) while draft mode is enabled, so the preview shows unpublished edits.
 *
 * It also opts the calling route into request-time rendering. That alone does
 * not bypass the Next.js data cache, where next-sanity 13 stores results until
 * an open browser reports a change; routes that fetch Sanity content therefore
 * set `export const dynamic = "force-dynamic"`, which replaces the removed
 * `fetchOptions: { revalidate: 0 }` and serves published content immediately.
 */
export async function sanityFetch<const QueryString extends string>(
  options: Omit<Parameters<typeof live.sanityFetch<QueryString>>[0], "stega">,
) {
  await connection();

  return live.sanityFetch({ ...options, stega: false });
}
