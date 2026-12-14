"use client";
import {
  NarrativeBlock,
  IllustrationBlock,
  ComicBlock,
  CharacterCardBlock,
  TimelineBlock,
  QuoteBlock,
  FactBlock,
  CalloutBlock,
  DividerBlock,
  RelatedStoryBlock,
} from "./Blocks";

// Block type → component. To add a new block type, create a component that
// accepts { block, context } and register it here (see docs/CONTENT_GUIDE.md).
export const blockComponents = {
  narrative: NarrativeBlock,
  illustration: IllustrationBlock,
  comic: ComicBlock,
  character_card: CharacterCardBlock,
  timeline: TimelineBlock,
  quote: QuoteBlock,
  fact: FactBlock,
  callout: CalloutBlock,
  highlight: CalloutBlock,
  divider: DividerBlock,
  related_story: RelatedStoryBlock,
};

export default function BlockRenderer({ blocks = [], context }) {
  return (
    <div className="space-y-12 sm:space-y-14">
      {blocks.map((block, i) => {
        const Component = blockComponents[block.type];
        if (!Component) {
          if (process.env.NODE_ENV !== "production") {
            return (
              <p key={i} className="mx-auto max-w-xl rounded border-2 border-dashed border-terracotta p-3 font-mono text-sm text-terracotta">
                Unknown block type “{block.type}”
              </p>
            );
          }
          return null;
        }
        return <Component key={i} block={block} context={context} />;
      })}
    </div>
  );
}
