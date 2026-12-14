// Scene script for the reader: the story's own protagonist walks through it.
//
// For each story:
//   protagonist  who lives inside the story (an illustration key, so a
//                generated plate replaces the drawing when there is one)
//   voice        "character": lines are short asides in their own voice,
//                labelled as retold; "narrator": the figure appears but does
//                not speak (used for figures sacred in living traditions)
//   chapters     one entry per chapter, in order:
//     scene  animated backdrop (see components/story/scenes)
//     pose   how the protagonist enters the tableau
//     mood   how they react while you read (idle animation in the margin)
//     line   one sentence; must agree with the chapter text and sources
//
// Scenes: dawn, river, storm, arrows, arena, cave, sea, fire, night, web, stone
// Poses:  rise, drift, stand, recoil, bow, turn, hide, watch
// Moods:  calm, glow, tense, sorrow, wonder, sly

export const sceneScripts = {
  "the-tragedy-of-karna": {
    protagonist: { name: "Karna", illustration: "karna-portrait", accent: "gold" },
    voice: "character",
    chapters: [
      { scene: "dawn", pose: "rise", mood: "glow", line: "Before I had a name, I had a father in the sky and a mother who was afraid." },
      { scene: "river", pose: "drift", mood: "wonder", line: "A basket, a river, a charioteer's family. That was my first kingdom." },
      { scene: "storm", pose: "recoil", mood: "tense", line: "I lied to learn from the greatest teacher. I paid for it with a curse." },
      { scene: "arena", pose: "stand", mood: "sorrow", line: "I matched every feat. They still asked whose son I was." },
      { scene: "fire", pose: "stand", mood: "glow", line: "He gave me a crown when no one else would give me a seat." },
      { scene: "night", pose: "watch", mood: "tense", line: "They offered me a throne and a family. I had already given my word." },
      { scene: "arrows", pose: "bow", mood: "sorrow", line: "On the seventeenth day, the wheel sank and every curse came due." },
      { scene: "dawn", pose: "rise", mood: "calm", line: "Are you your birth, or your choices? They never stopped asking me." },
    ],
  },
  "why-medusa-turned-people-into-stone": {
    protagonist: { name: "Medusa", illustration: "medusa-portrait", accent: "verdigris" },
    voice: "character",
    chapters: [
      { scene: "sea", pose: "watch", mood: "calm", line: "Three sisters at the edge of the world, and only one of us could die." },
      { scene: "storm", pose: "recoil", mood: "sorrow", line: "Some poets say I was born like this. Ovid says it was done to me." },
      { scene: "stone", pose: "turn", mood: "tense", line: "He never looked at me. He looked at my reflection." },
      { scene: "dawn", pose: "rise", mood: "glow", line: "They put my face on their shields, to keep harm away." },
    ],
  },
  "the-story-of-amaterasu": {
    protagonist: { name: "Amaterasu", illustration: "amaterasu-portrait", accent: "gold" },
    voice: "narrator",
    chapters: [
      { scene: "river", pose: "rise", mood: "glow", line: "From the washing of an eye, the sun was born." },
      { scene: "storm", pose: "recoil", mood: "tense", line: "The storm brother would not leave." },
      { scene: "cave", pose: "hide", mood: "sorrow", line: "When the sun hid, the whole world went dark." },
      { scene: "dawn", pose: "rise", mood: "calm", line: "She is still honoured at Ise today." },
    ],
  },
  "how-loki-became-the-god-of-mischief": {
    protagonist: { name: "Loki", illustration: "loki-portrait", accent: "oxblood" },
    voice: "character",
    chapters: [
      { scene: "fire", pose: "turn", mood: "sly", line: "No job, no temple, a giant for a father. And yet here I am." },
      { scene: "night", pose: "stand", mood: "sly", line: "I break things. Then, usually, I fix them. Usually." },
      { scene: "storm", pose: "recoil", mood: "tense", line: "One feast, a few too many truths, and no way back." },
      { scene: "fire", pose: "watch", mood: "sly", line: "The comic-book brother? The medieval poems never heard of him." },
    ],
  },
  "the-mystery-of-pandoras-box": {
    protagonist: { name: "Pandora", illustration: "pandora-portrait", accent: "oxblood" },
    voice: "character",
    chapters: [
      { scene: "fire", pose: "rise", mood: "wonder", line: "Prometheus stole fire. I was the gift sent back." },
      { scene: "storm", pose: "recoil", mood: "tense", line: "One lid. Everything flew out except hope." },
      { scene: "night", pose: "turn", mood: "sly", line: "It was a jar, not a box. Blame a sixteenth-century translator." },
      { scene: "dawn", pose: "watch", mood: "calm", line: "Was hope a comfort or a trap? People still argue." },
    ],
  },
  "anansi-and-the-sky-gods-stories": {
    protagonist: { name: "Anansi", illustration: "spider", accent: "gold" },
    voice: "character",
    chapters: [
      { scene: "dawn", pose: "rise", mood: "sly", line: "Every story belonged to the sky god. So I asked the price." },
      { scene: "web", pose: "stand", mood: "sly", line: "A python, a leopard, the hornets and a fairy. Not one of them by strength." },
      { scene: "sea", pose: "drift", mood: "wonder", line: "They carried me across an ocean, and I kept telling stories." },
    ],
  },
  "why-do-we-say-achilles-heel": {
    protagonist: { name: "Achilles", illustration: "achilles-portrait", accent: "lapis" },
    voice: "character",
    chapters: [
      { scene: "river", pose: "drift", mood: "calm", line: "My mother held me by the heel, so the river never touched it." },
      { scene: "arrows", pose: "watch", mood: "sly", line: "Homer never mentions my heel. That story came much later." },
    ],
  },
  "what-exactly-is-a-kitsune": {
    protagonist: { name: "Kitsune", illustration: "kitsune", accent: "oxblood" },
    voice: "character",
    chapters: [
      { scene: "night", pose: "turn", mood: "sly", line: "Live long enough and you grow another tail. The wisest of us have nine." },
      { scene: "dawn", pose: "watch", mood: "calm", line: "Some of us carry messages for Inari. Some of us just like tricks." },
    ],
  },
  "who-was-anubis": {
    protagonist: { name: "Anubis", illustration: "anubis", accent: "lapis" },
    voice: "character",
    chapters: [
      { scene: "night", pose: "watch", mood: "calm", line: "I kept watch over the tombs, and over the people inside them." },
      { scene: "dawn", pose: "stand", mood: "glow", line: "A heart on one side of the scales, a feather on the other." },
    ],
  },
  "what-does-ragnarok-mean": {
    protagonist: { name: "Odin", illustration: "odin-portrait", accent: "lapis" },
    voice: "character",
    chapters: [{ scene: "fire", pose: "watch", mood: "tense", line: "The fate of the gods. I gave an eye for wisdom, and the end was still foretold." }],
  },
  "the-trojan-horse": {
    protagonist: { name: "Odysseus", illustration: "odysseus-portrait", accent: "gold" },
    voice: "character",
    chapters: [
      { scene: "night", pose: "hide", mood: "sly", line: "Ten years of siege, and they let us in with a gift." },
      { scene: "stone", pose: "watch", mood: "calm", line: "Was there ever a real horse? Archaeologists are still arguing." },
    ],
  },
  "change-and-the-moon": {
    protagonist: { name: "Chang'e", illustration: "change-portrait", accent: "lapis" },
    voice: "character",
    chapters: [
      { scene: "fire", pose: "watch", mood: "tense", line: "Ten suns burned the earth until my husband's arrows left only one." },
      { scene: "night", pose: "rise", mood: "wonder", line: "One sip, and I was lighter than air, all the way to the moon." },
    ],
  },
  "arjuna-and-the-birds-eye": {
    protagonist: { name: "Arjuna", illustration: "arjuna-portrait", accent: "gold" },
    voice: "character",
    chapters: [{ scene: "arrows", pose: "stand", mood: "calm", line: "The others saw a tree and a bird. I saw only the eye." }],
  },
};

export function getSceneScript(slug) {
  return sceneScripts[slug] ?? null;
}
