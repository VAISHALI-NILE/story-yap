"use client";
import { motion } from "motion/react";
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
              <p key={i} className="mx-auto max-w-xl rounded border border-dotted border-oxblood p-3 font-caps text-sm text-oxblood">
                Unknown block type “{block.type}”
              </p>
            );
          }
          return null;
        }
        // Text is never hidden; illustrated blocks rise into place as you reach them.
        if (block.type === "narrative") return <Component key={i} block={block} context={context} />;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <Component block={block} context={context} />
          </motion.div>
        );
      })}
    </div>
  );
}
