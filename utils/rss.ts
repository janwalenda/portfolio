import { imageURL } from "@/lib/imageURL";
import { type GET_ALL_POSTS_QUERY_DESC_RESULT } from "@/sanity.types";
import RSS from "rss";
import { toHTML } from "@portabletext/to-html";
import { renderMarkdownToHtml } from "@/lib/markdown";

export default async function generateRssFeed(
  allPosts: NonNullable<GET_ALL_POSTS_QUERY_DESC_RESULT>,
) {
  const site_url = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  const feedOptions: RSS.FeedOptions = {
    title: "Blogbeitraege | RSS-Feed",
    description: "Aktuelle Blogbeitraege von Jan Walenda.",
    site_url: site_url,
    feed_url: `${site_url}/blog/rss`,
    image_url: allPosts[0].mainImage
      ? imageURL(allPosts[0].mainImage).url()
      : "",
    pubDate: new Date(),
    copyright: `Alle Rechte vorbehalten ${new Date().getFullYear()}`,
    language: "de",
  };

  const feed = new RSS(feedOptions);

  // Add each individual post to the feed.
  for (const post of allPosts) {
    feed.item({
      title: post.title || "",
      description: post.description || "",
      author: "Jan Walenda",
      url: `${site_url}/blog/${post.slug?.current}`,
      date: post.publishedAt ? new Date(post.publishedAt) : new Date(),
      guid: post._id,
      enclosure: post.mainImage
        ? {
            url: imageURL(post.mainImage).format("png").url(),
            type: "image/png",
          }
        : undefined,
      categories: post.seo?.metaKeywords,
      custom_elements: [
        {
          "content:encoded": post.content
            ? await renderMarkdownToHtml(post.content)
            : post.body
              ? toHTML(post.body, {
                  components: {
                    types: {
                      image: ({ value }) => {
                        const caption = value.caption
                          ? `<figcaption>${value.caption}</figcaption>`
                          : "";

                        return `<figure><img src="${imageURL(value).format("png").url()}" alt="${value.alt || ""}"/>${caption}</figure>`;
                      },
                      code: ({ value }) => {
                        return `<pre><code>${value.code}</code></pre>`;
                      },
                      callout: ({ value }) => {
                        const title = value.title
                          ? `<strong>${value.title}</strong>`
                          : "";

                        return `<aside><p>${title}</p><p>${value.body || ""}</p></aside>`;
                      },
                    },
                    marks: {
                      code: ({ children }) => `<code>${children}</code>`,
                    },
                    block: {
                      blockquote: ({ children }) =>
                        `<blockquote>${children}</blockquote>`,
                    },
                  },
                })
              : "",
        },
      ],
    });
  }

  // Write the RSS feed to a file as XML.
  return feed.xml({ indent: true });
}
