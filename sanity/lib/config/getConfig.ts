import { defineQuery } from "next-sanity";
import { sanityFetch } from "../live";
import { unstable_rethrow } from "next/navigation";

export const GET_CONFIG_QUERY = defineQuery(`
  *[
    _type == "siteSettings"
    && _id == "siteSettings"
  ][0] {
    ...,
    headerLinks[]-> {
      ...,
      icon {
        ...
      }
    },
    footerColumns[] {
      ...,
      links[]-> {
        ...,
        icon {
          ...
        }
      }
    }
  }
`);

export async function getConfig() {
  try {
    const config = await sanityFetch({
      query: GET_CONFIG_QUERY,
      perspective: "published",
    });

    return config.data || null;
  } catch (error) {
    unstable_rethrow(error);

    console.error("Error fetching config:", error);

    return null;
  }
}
