import { type SchemaTypeDefinition } from "sanity";
import { siteSettingsType } from "./siteSettingsType";
import { linkType } from "./linkType";
import { heroType } from "./heroType";
import { faqType } from "./faqType";
import { faqsType } from "./faqsType";
import { featuresType } from "./featuresType";
import { pageBuilderType } from "./pageBuilderType";
import { pageType } from "./pageType";
import { blockContentType } from "./blockContentType";
import { splitImageType } from "./splitImageType";
import { categoryType } from "./categoryType";
import { authorType } from "./authorType";
import { postType } from "./postType";
import { cardType } from "./cardType";
import { gridType } from "./gridType";
import { footerColBuilderType } from "./footerColBuilderType";
import { textBlockType } from "./textBlockType";
import { seoType } from "./seoType";
import { seasonEventType } from "./seasonEventType";
import { homepageType } from "./homepageType";
import { homepageHeroType } from "./homepageHeroType";
import { serviceType } from "./serviceType";
import { technologyType } from "./technologyType";
import { ctaSectionType } from "./ctaSectionType";
import { calloutType } from "./calloutType";
import { formType } from "./formType";
import { formFieldType } from "./formFieldType";
import { formSectionType } from "./formSectionType";
import { designSystemType } from "./designSystemType";
import { themeColorsType } from "./themeColorsType";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    blockContentType,
    calloutType,
    siteSettingsType,
    splitImageType,
    linkType,
    heroType,
    faqType,
    faqsType,
    featuresType,
    pageBuilderType,
    pageType,
    categoryType,
    authorType,
    postType,
    cardType,
    textBlockType,
    formType,
    formFieldType,
    formSectionType,
    gridType,
    footerColBuilderType,
    seoType,
    seasonEventType,
    // Homepage schemas
    homepageType,
    homepageHeroType,
    serviceType,
    technologyType,
    ctaSectionType,
    // Design system
    designSystemType,
    themeColorsType,
  ],
};
