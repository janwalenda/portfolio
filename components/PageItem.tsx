import ContentHero from "./ContentHero";
import ContentSplitImage from "./ContentSplitImage";
import ContentFeatures from "./ContentFeatures";
import ContentFaqs from "./ContentFaqs";
import ContentTextBlock from "./ContentTextBlock";
import ContactForm from "./ContactForm";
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

    case "contactForm": {
      return (
        <ContactForm
          key={content._key}
          title={content.title}
          intro={content.intro}
          successMessage={content.successMessage}
        />
      );
    }

    default: {
      return null;
    }
  }
}
