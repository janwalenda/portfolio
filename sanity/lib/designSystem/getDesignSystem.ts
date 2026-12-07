import { defineQuery } from "next-sanity";
import { unstable_rethrow } from "next/navigation";
import { sanityFetch } from "../live";

const DESIGN_SYSTEM_QUERY = defineQuery(`
  *[_type == "designSystem" && _id == "designSystem"][0]{
    light,
    dark
  }
`);

export async function getDesignSystem() {
  try {
    const designSystem = await sanityFetch({ query: DESIGN_SYSTEM_QUERY });

    return designSystem.data;
  } catch (error) {
    unstable_rethrow(error);

    console.error("Error fetching design system:", error);

    return null;
  }
}
