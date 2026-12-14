// Greek stories: Medusa (comic-led, "versions" format), Pandora (myth-busting
// explainer), Achilles' heel (expression in two chapters), Trojan horse
// (myth vs history).

export const medusa = {
  id: "medusa",
  slug: "why-medusa-turned-people-into-stone",
  title: "Why Medusa Turned People Into Stone",
  subtitle: "A monster, a victim, or both?",
  hook: "Her stare turned heroes into statues. But the ancient writers never agreed on how she got that way — and one version changes everything.",
  introduction:
    "Medusa is the most famous monster of Greek mythology. Her story has two very different beginnings, and which one you hear changes how you see her.",
  culture: "greece",
  category: "mythology",
  topics: ["mythology", "symbols"],
  readingTime: 5,
  featured: true,
  tags: ["Gorgon", "Perseus", "Athena", "Poseidon", "Ovid"],
  cover: { illustration: "medusa-portrait", accent: "sage", motif: "waves" },
  defaultMode: "chapters",
  characters: ["medusa", "perseus", "athena"],
  relatedStories: ["pandora", "achilles-heel", "kitsune"],
  chapters: [
    {
      id: "three-sisters",
      title: "Three sisters at the edge of the world",
      kicker: "Meet the Gorgons",
      blocks: [
        {
          type: "narrative",
          dropCap: true,
          content:
            "Far to the west, at the edge of the known world, lived three sisters called the Gorgons: Stheno, Euryale and Medusa. In the poet [[Hesiod|A Greek poet of around 700 BCE. His Theogony is one of our oldest sources for the Greek gods.]]'s account, two of them were immortal. Medusa was not.\n\nAncient artists painted Gorgons with wide grins, tusks, lolling tongues and snakes for hair. Anyone who met their gaze turned to stone.",
        },
        {
          type: "character_card",
          characterId: "medusa",
        },
      ],
    },
    {
      id: "two-beginnings",
      title: "Two beginnings",
      kicker: "Born a monster — or made one?",
      blocks: [
        {
          type: "comic",
          title: "Version A: the older poets",
          panels: [
            { illustration: "gorgon-mask", caption: "In the earliest Greek sources, the Gorgons are simply monsters, daughters of ancient sea gods." },
            { illustration: "stone-figure", caption: "No reason is given for Medusa's power. It is just what Gorgons do." },
          ],
        },
        {
          type: "comic",
          title: "Version B: Ovid, writing in Rome around 8 CE",
          panels: [
            { illustration: "maiden-hair", caption: "Medusa was a beautiful young woman, famous for her hair." },
            { illustration: "temple", caption: "The sea god Poseidon assaulted her inside a temple of Athena." },
            { illustration: "medusa-portrait", caption: "Athena, outraged that her temple was defiled, turned Medusa's hair into snakes." },
          ],
        },
        {
          type: "callout",
          variant: "versions",
          heading: "Why this matters",
          content:
            "In Ovid's version, Medusa is punished for something done to her. Many modern writers and artists read her as a victim rather than a villain, and she has become a symbol of anger at injustice. Ovid himself does not tell us how to feel — he moves straight on.",
        },
      ],
    },
    {
      id: "perseus-and-the-mirror-shield",
      title: "Perseus and the mirror shield",
      kicker: "How do you fight what you can't look at?",
      blocks: [
        {
          type: "narrative",
          content:
            "A young man named [[Perseus|Son of Zeus and the mortal princess Danaë.]] was tricked by a king into promising to bring back Medusa's head — a mission no one expected him to survive.\n\nThe gods were on his side. He collected winged sandals, a cap that made him invisible, a curved sword and a special bag. Athena gave him advice, and in later versions a polished bronze shield.",
        },
        {
          type: "timeline",
          heading: "The quest, step by step",
          items: [
            { label: "1", title: "The Graeae", text: "Three old sisters who share one eye. Perseus snatches it until they tell him the way." },
            { label: "2", title: "The gear", text: "Sandals, cap and bag from the nymphs; a sword from Hermes." },
            { label: "3", title: "The reflection", text: "He approaches the sleeping Gorgons looking only at their reflection." },
            { label: "4", title: "The strike", text: "He beheads Medusa and flies off, invisible, as her sisters wake." },
          ],
        },
        {
          type: "fact",
          heading: "Surprise children",
          content:
            "When Medusa died, two children sprang from her neck: Pegasus, the winged horse, and the warrior Chrysaor — the sons of Poseidon.",
        },
      ],
    },
    {
      id: "a-head-that-kept-working",
      title: "A head that kept working",
      kicker: "From monster to protector",
      blocks: [
        {
          type: "narrative",
          content:
            "Even severed, Medusa's head could still turn people to stone. Perseus used it to petrify the king who had sent him. Then he gave it to Athena, who set it on her [[aegis|A goatskin cloak or shield carried by Zeus and Athena.]].\n\nThe Greeks put Gorgon faces — the *gorgoneion* — on shields, temple roofs, coins and drinking cups. The face that killed became a face that protected, frightening away evil.",
        },
        {
          type: "illustration",
          illustration: "gorgon-mask",
          caption: "A gorgoneion, the protective Gorgon face found all over Greek art.",
          alt: "Ink drawing of a round Gorgon face with snakes and a wide grin",
          accent: "sage",
          layout: "inset",
        },
        {
          type: "callout",
          variant: "highlight",
          heading: "So why did she turn people to stone?",
          content:
            "Because that is what Gorgons did in the oldest stories — and, in Ovid's, because a goddess punished her for another god's crime. The myth never settles it. That uncertainty is part of why Medusa keeps being reinvented.",
        },
      ],
    },
  ],
  summary: {
    discovered: [
      "Medusa was one of three Gorgon sisters, and the only mortal one.",
      "Older Greek poets present her as a born monster; the Roman poet Ovid describes a woman punished by Athena after Poseidon's assault.",
      "Perseus killed her by watching her reflection, with gear lent by the gods.",
      "Her face became a protective symbol across the ancient Greek world.",
    ],
    takeaway: "Myths change with the teller. Medusa's story shows how one detail can turn a villain into a victim.",
  },
  sources: [
    { title: "Theogony", author: "Hesiod (c. 700 BCE)", type: "primary", note: "The Gorgons and Medusa's mortality." },
    { title: "Metamorphoses, Book 4", author: "Ovid (c. 8 CE)", type: "primary", note: "Medusa's transformation by Minerva (Athena)." },
    { title: "Bibliotheca (The Library), Book 2", author: "Attributed to Apollodorus (1st–2nd century CE)", type: "primary", note: "Perseus's quest in detail." },
  ],
  editorial: { status: "pending_review", note: "Pilot story awaiting specialist review; reference links will be added once verified." },
  publicationStatus: "published",
  publishedAt: "2026-11-05",
};

export const pandora = {
  id: "pandora",
  slug: "the-mystery-of-pandoras-box",
  title: "The Mystery of Pandora's Box",
  subtitle: "It wasn't a box, and hope may not be good news",
  hook: "Everyone knows Pandora opened a box and let evil into the world. Almost every word of that sentence is up for debate.",
  introduction:
    "The story comes from Hesiod, a Greek poet of around 700 BCE. Over the centuries, it gained a box, lost its jar, and became an everyday expression.",
  culture: "greece",
  category: "symbols",
  topics: ["mythology", "symbols", "expressions"],
  readingTime: 4,
  featured: true,
  tags: ["Hesiod", "Prometheus", "hope", "Erasmus", "expression"],
  cover: { illustration: "jar", accent: "terracotta", motif: "dots" },
  defaultMode: "scroll",
  characters: ["pandora", "zeus"],
  relatedStories: ["achilles-heel", "trojan-horse", "medusa"],
  chapters: [
    {
      id: "fire-and-punishment",
      title: "Fire, and a punishment",
      kicker: "Why the gods made Pandora",
      blocks: [
        {
          type: "narrative",
          dropCap: true,
          content:
            "The Titan [[Prometheus|A Titan who sided with humans. His name is often read as \"forethought\".]] stole fire from the gods and gave it to humanity. Zeus was furious. Humans had gained something precious, so he would give them something in return — a gift that was secretly a trap.\n\nHe ordered the smith god Hephaestus to shape a woman from earth and water. The other gods gave her gifts: beauty, skill, charm — and, from Hermes, a deceitful mind. She was named Pandora.",
        },
        {
          type: "character_card",
          characterId: "pandora",
        },
      ],
    },
    {
      id: "the-jar",
      title: "The jar",
      kicker: "What actually happened",
      blocks: [
        {
          type: "comic",
          panels: [
            { illustration: "pandora-portrait", caption: "Pandora is sent to Epimetheus, Prometheus's brother, who accepts her despite being warned never to take a gift from Zeus." },
            { illustration: "jar", caption: "She lifts the lid of a great jar." },
            { illustration: "swirls", caption: "Out fly sickness, toil and countless troubles, scattering over the earth." },
            { illustration: "jar-closed", caption: "She slams the lid down. Only Hope (Elpis) is left inside, caught under the rim." },
          ],
        },
        {
          type: "callout",
          variant: "versions",
          heading: "Who filled the jar?",
          content:
            "Hesiod never clearly says where the jar came from or who filled it. Later writers added explanations — some even say the jar held blessings, not evils.",
        },
      ],
    },
    {
      id: "how-the-jar-became-a-box",
      title: "How the jar became a box",
      kicker: "A translation slip",
      blocks: [
        {
          type: "fact",
          heading: "Pithos, not pyxis",
          content:
            "Hesiod's word is *pithos* — a large earthenware storage jar, sometimes as tall as a person. In the 16th century the scholar Erasmus, retelling the story in Latin, used *pyxis*, a small box. The box stuck, and painters followed.",
        },
        {
          type: "illustration",
          illustration: "jar-vs-box",
          caption: "What Hesiod described (left) and what most of us picture (right).",
          alt: "Ink drawing of a tall storage jar next to a small lidded box",
          accent: "mustard",
          layout: "wide",
        },
        {
          type: "narrative",
          content:
            "Today \"to open Pandora's box\" means to start something that causes many unexpected problems — usually ones you can't take back. The expression is much younger than the myth.",
        },
      ],
    },
    {
      id: "the-problem-of-hope",
      title: "The problem of hope",
      kicker: "Blessing or curse?",
      blocks: [
        {
          type: "narrative",
          content:
            "Why was hope in a jar full of evils at all? Readers have argued about this for centuries.\n\nSome say hope is the one comfort left to humanity. Others say it is the cruellest evil of all, because it keeps us going when things are hopeless. A third reading: hope stayed in the jar, so we *don't* have it — we are left with only false expectation.",
        },
        {
          type: "callout",
          variant: "context",
          heading: "A note on Hesiod",
          content:
            "Hesiod uses Pandora to blame women for human suffering. Modern retellings often question that framing, and it helps to read the myth as a product of its time rather than a timeless truth.",
        },
      ],
    },
  ],
  summary: {
    discovered: [
      "Pandora was made on Zeus's orders as punishment for Prometheus's gift of fire.",
      "In the original Greek she opened a large jar (pithos), not a box.",
      "The \"box\" comes from a 16th-century Latin retelling by Erasmus.",
      "Whether the hope left inside is good or bad is still debated.",
    ],
    takeaway: "Famous expressions carry old stories — and sometimes old mistakes — inside them.",
  },
  sources: [
    { title: "Works and Days", author: "Hesiod (c. 700 BCE)", type: "primary", note: "The jar and Hope." },
    { title: "Theogony", author: "Hesiod (c. 700 BCE)", type: "primary", note: "The making of the first woman." },
    { title: "Adagia", author: "Desiderius Erasmus (1508 and later editions)", type: "primary", note: "Latin retelling where the jar becomes a box (pyxis)." },
    { title: "Pandora's Box: The Changing Aspects of a Mythical Symbol", author: "Dora and Erwin Panofsky (1956)", type: "secondary" },
  ],
  editorial: { status: "pending_review", note: "Pilot story awaiting specialist review; reference links will be added once verified." },
  publicationStatus: "published",
  publishedAt: "2026-11-08",
};

export const achillesHeel = {
  id: "achilles-heel",
  slug: "why-do-we-say-achilles-heel",
  title: "Why Do We Say “Achilles' Heel”?",
  subtitle: "The greatest warrior of Troy, undone by one small spot",
  hook: "The strongest hero of the Trojan War had exactly one weak point. Homer never mentioned it.",
  introduction: "A two-minute story behind one of the most-used phrases in English.",
  culture: "greece",
  category: "expressions",
  topics: ["expressions", "mythology", "epics"],
  readingTime: 3,
  featured: false,
  tags: ["Achilles", "Thetis", "Trojan War", "expression"],
  cover: { illustration: "heel-arrow", accent: "terracotta", motif: "hatch" },
  defaultMode: "scroll",
  characters: ["achilles"],
  relatedStories: ["trojan-horse", "pandora", "karna"],
  chapters: [
    {
      id: "the-dip",
      title: "The dip in the river",
      kicker: "A mother's protection",
      blocks: [
        {
          type: "narrative",
          dropCap: true,
          content:
            "Achilles was the son of a mortal king, Peleus, and a sea nymph, Thetis. Thetis wanted her son to be immortal. In a version told by the Roman-era poet [[Statius|A poet writing in Latin around 95 CE. His unfinished Achilleid is a key source for the heel story.]], she dipped the baby in the river Styx, whose waters made him invulnerable.\n\nShe held him by the heel. The water never touched it.",
        },
        {
          type: "comic",
          panels: [
            { illustration: "river-dip", caption: "Thetis lowers baby Achilles into the Styx…" },
            { illustration: "heel-arrow", caption: "…years later, at Troy, an arrow from Paris — guided by Apollo — finds that one spot." },
          ],
        },
      ],
    },
    {
      id: "the-phrase",
      title: "From myth to phrase",
      kicker: "What Homer didn't say",
      blocks: [
        {
          type: "fact",
          heading: "Not in the Iliad",
          content:
            "Homer's Iliad, our oldest Achilles story, never says he was invulnerable. Other ancient versions have Thetis holding him over a fire to burn away his mortality. The heel became the famous version much later.",
        },
        {
          type: "narrative",
          content:
            "Today an \"Achilles' heel\" is a single weakness in someone or something otherwise strong. The tendon at the back of your ankle — the Achilles tendon — was named after him by the Flemish anatomist Philip Verheyen in 1693.",
        },
        { type: "character_card", characterId: "achilles" },
      ],
    },
  ],
  summary: {
    discovered: [
      "In later versions, Thetis dipped Achilles in the Styx holding him by the heel.",
      "Homer's Iliad doesn't mention the invulnerability at all.",
      "The expression means a single fatal weakness.",
    ],
    takeaway: "Even the strongest have a weak spot — and even famous myths have a younger history than you'd think.",
  },
  sources: [
    { title: "Achilleid", author: "Statius (c. 95 CE)", type: "primary", note: "The dipping in the Styx." },
    { title: "Iliad", author: "Homer (c. 8th century BCE)", type: "primary" },
    { title: "Argonautica, Book 4", author: "Apollonius of Rhodes (3rd century BCE)", type: "primary", note: "Thetis and the fire." },
  ],
  editorial: { status: "pending_review", note: "Pilot story awaiting specialist review; reference links will be added once verified." },
  publicationStatus: "published",
  publishedAt: "2026-11-10",
};

export const trojanHorse = {
  id: "trojan-horse",
  slug: "the-trojan-horse",
  title: "The Trojan Horse",
  subtitle: "The most famous trick in history — if it happened",
  hook: "Ten years of war, ended by a wooden horse. Did Troy really fall this way? Archaeologists have found the city. They haven't found the horse.",
  introduction: "A story that sits where legend and archaeology meet.",
  culture: "greece",
  category: "history",
  topics: ["history", "epics", "expressions", "mysteries"],
  readingTime: 4,
  featured: false,
  tags: ["Troy", "Odysseus", "Virgil", "archaeology", "expression"],
  cover: { illustration: "trojan-horse", accent: "mustard", motif: "dots" },
  defaultMode: "scroll",
  characters: ["odysseus", "athena", "achilles"],
  relatedStories: ["achilles-heel", "pandora", "medusa"],
  chapters: [
    {
      id: "the-gift",
      title: "The gift",
      kicker: "Year ten of the war",
      blocks: [
        {
          type: "narrative",
          dropCap: true,
          content:
            "After ten years of siege, the Greek army seemed to give up. Their ships sailed away, leaving behind a giant wooden horse — an offering, it seemed, to the goddess Athena.\n\nInside, hidden in its belly, waited the best Greek warriors. The plan is credited to [[Odysseus|King of Ithaca, the cleverest of the Greek commanders.]].",
        },
        {
          type: "comic",
          panels: [
            { illustration: "trojan-horse", caption: "The Trojans find the horse on the empty beach." },
            { illustration: "priest-warning", caption: "The priest Laocoön warns them not to trust it.", speech: "I fear the Greeks, even bearing gifts!" },
            { illustration: "sea-serpents", caption: "Sea serpents rise from the water and kill him. The Trojans take it as a sign." },
            { illustration: "city-gate", caption: "They drag the horse inside. That night the warriors climb out and open the gates." },
          ],
        },
        {
          type: "quote",
          text: "Timeo Danaos et dona ferentes — I fear the Greeks, even when they bring gifts.",
          attribution: "Laocoön, in Virgil's Aeneid, Book 2",
          kind: "translation",
          note: "One of the best-known lines in Latin literature.",
        },
      ],
    },
    {
      id: "myth-or-history",
      title: "Myth or history?",
      kicker: "What we actually know",
      blocks: [
        {
          type: "timeline",
          heading: "From poem to dig site",
          items: [
            { label: "c. 1180 BCE", title: "A city burns", text: "Archaeologists find signs of destruction at Hisarlik in modern Türkiye, widely identified with Troy." },
            { label: "c. 8th c. BCE", title: "Homer", text: "The Odyssey mentions the horse; the Iliad ends before it." },
            { label: "c. 19 BCE", title: "Virgil", text: "The Aeneid tells the full story from the Trojan side." },
            { label: "1870s", title: "Excavation", text: "Heinrich Schliemann digs at Hisarlik — damaging some layers in the process." },
          ],
        },
        {
          type: "callout",
          variant: "versions",
          heading: "Theories, not answers",
          content:
            "No evidence of an actual wooden horse has been found. Some historians suggest the story remembers a siege engine, or a horse-shaped image of Poseidon linked to an earthquake. These are guesses; the honest answer is that we don't know.",
        },
        {
          type: "fact",
          heading: "Still with us",
          content:
            "A \"Trojan horse\" today is anything that looks harmless but hides a threat — including malicious software disguised as a useful program.",
        },
      ],
    },
  ],
  summary: {
    discovered: [
      "The Greeks hid warriors inside a wooden horse left as a 'gift'.",
      "The story is told in Homer's Odyssey and in full in Virgil's Aeneid.",
      "Troy was a real city, but there is no evidence of the horse itself.",
    ],
    takeaway: "Beware of gifts that are too good to be true — and of stories that sound too neat to be history.",
  },
  sources: [
    { title: "Odyssey, Books 4 and 8", author: "Homer", type: "primary" },
    { title: "Aeneid, Book 2", author: "Virgil (c. 19 BCE)", type: "primary" },
  ],
  editorial: { status: "pending_review", note: "Pilot story awaiting specialist review; archaeological dates and reference links will be verified." },
  publicationStatus: "published",
  publishedAt: "2026-11-12",
};
