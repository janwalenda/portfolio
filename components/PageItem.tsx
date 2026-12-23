import ContentHero from "./ContentHero";
import ContentSplitImage from "./ContentSplitImage";
import ContentFeatures from "./ContentFeatures";
import ContentFaqs from "./ContentFaqs";
import ContentTextBlock from "./ContentTextBlock";
import FormSection from "./form/FormSection";
import GridItem, { type CardWithExpandedAction } from "./GridItem";
import { type PageItemProps } from "../lib/pageItemTypes";

export type { PageItemProps };

export default function PageItem({
  content,
  isPageTitleHero = false,
  hideTextBlockTitle = false,
}: PageItemProps & {
  isPageTitleHero?: boolean;
  hideTextBlockTitle?: boolean;
}) {
  if (!content) {
    return null;
  }

  switch (content._type) {
    case "hero": {
      return (
        <ContentHero
          key={content._key}
          content={content}
          asPageTitle={isPageTitleHero}
        />
      );
    }

    case "splitImage": {
      return <ContentSplitImage key={content._key} content={content} />;
    }

    case "grid": {
      return (
        <GridItem
          key={content._key}
          cards={(content.components || []) as CardWithExpandedAction[]}
        />
      );
    }

    case "features": {
      return <ContentFeatures key={content._key} {...content} />;
    }

    case "faqs": {
      return <ContentFaqs key={content._key} {...content} />;
    }

    case "textBlock": {
      return (
        <ContentTextBlock
          key={content._key}
          {...content}
          hideTitle={hideTextBlockTitle}
        />
      );
    }

    case "formSection": {
      return (
        <FormSection
          key={content._key}
          title={content.title}
          intro={content.intro}
          form={content.form}
        />
      );
    }

    default: {
      return null;
    }
  }
}
