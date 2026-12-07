import { getAllPosts } from "@/sanity/lib/blog/getAllPosts";
import generateRssFeed from "@/utils/rss";

// Sanity content must not be served from the Next.js data cache: next-sanity
// only revalidates it through an open browser, so publishes could go unseen.
export const dynamic = "force-dynamic";

export async function GET() {
  const allPosts = await getAllPosts("desc");
  const rssFeed = await generateRssFeed(allPosts);

  return new Response(rssFeed, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
