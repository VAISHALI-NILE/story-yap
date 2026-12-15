// Norse, Egyptian and Akan stories.

export const loki = {
  id: "loki",
  slug: "how-loki-became-the-god-of-mischief",
  title: "How Loki Became the God of Mischief",
  subtitle: "A trickster's case file",
  hook: "He cut off a goddess's hair, gave birth to an eight-legged horse and arranged the death of the most beloved god. Strangely, no ancient source calls him the god of mischief.",
  introduction:
    "Loki is everywhere in modern pop culture. This is a case file on the Loki of the medieval Icelandic sources — funnier, stranger and darker.",
  culture: "norse",
  category: "mythology",
  topics: ["mythology", "symbols"],
  readingTime: 6,
  featured: true,
  tags: ["trickster", "Edda", "Thor", "Odin", "Baldr", "shape-shifter"],
  cover: { illustration: "loki-portrait", accent: "verdigris", motif: "flames" },
  defaultMode: "scroll",
  characters: ["loki", "odin", "thor"],
  relatedStories: ["ragnarok", "anansi", "kitsune"],
  chapters: [
    {
      id: "not-a-god-of-anything",
      title: "Not a god of anything (officially)",
      kicker: "File #1: identity",
      blocks: [
        { type: "character_card", characterId: "loki", note: "Case file subject." },
        {
          type: "narrative",
          dropCap: true,
          content:
            "Most Norse gods have a job: Thor guards against giants, Freyr brings harvests. Loki doesn't. He is the son of a giant, yet lives among the gods, and the 13th-century Icelandic writer [[Snorri Sturluson|Icelandic poet and politician (1179–1241) who wrote the Prose Edda, our main guide to Norse myth.]] describes him as handsome, changeable and the originator of deceit.\n\nThe tidy title \"god of mischief\" is a modern label, popularised by comics and films.",
        },
        {
          type: "callout",
          variant: "context",
          heading: "How we know any of this",
          content:
            "Almost everything we know about Norse myth was written down in Iceland in the 1200s — some two centuries after Scandinavia converted to Christianity. The writers were Christians recording an older world, and they may have shaped Loki to fit their own ideas.",
        },
      ],
    },
    {
      id: "trouble-and-repairs",
      title: "The trickster who fixed his own mistakes",
      kicker: "File #2: incidents",
      blocks: [
        {
          type: "timeline",
          heading: "Selected incidents",
          items: [
            { label: "Incident", title: "Sif's hair", text: "Loki shaves Thor's wife Sif bald. To save his skin he gets dwarves to forge her golden hair — plus Odin's spear, a folding ship and, eventually, Thor's hammer Mjölnir." },
            { label: "Incident", title: "The builder's horse", text: "To sabotage a deal with a giant builder, Loki turns into a mare and lures away the builder's stallion. Months later he gives birth to Sleipnir, Odin's eight-legged horse." },
            { label: "Incident", title: "Idun's apples", text: "He lets a giant kidnap Idun, keeper of the apples of youth. The gods start ageing until Loki, as a falcon, brings her back." },
            { label: "Assist", title: "Thor in a wedding dress", text: "When a giant steals Mjölnir, Loki helps Thor disguise himself as the goddess Freyja to win it back." },
          ],
        },
        {
          type: "fact",
          heading: "Pattern spotted",
          content: "In most early stories Loki creates a crisis and then solves it — often leaving the gods better off than before. That is classic trickster behaviour, found in stories all over the world.",
        },
      ],
    },
    {
      id: "when-the-jokes-turned-dark",
      title: "When the jokes turned dark",
      kicker: "File #3: Baldr",
      blocks: [
        {
          type: "comic",
          panels: [
            { illustration: "mistletoe", caption: "Every thing in the world swore not to harm Baldr, the beloved god — except the mistletoe, thought too young to ask." },
            { illustration: "loki-portrait", caption: "Loki finds out, and puts a mistletoe dart into the hands of Baldr's blind brother." },
            { illustration: "broken-bow", caption: "Baldr dies. Loki then refuses to weep him back from the dead." },
            { illustration: "serpent-bowl", caption: "The gods bind Loki under a serpent dripping venom. His wife Sigyn catches the drops in a bowl; when she empties it, he writhes — and the earth quakes." },
          ],
        },
        {
          type: "narrative",
          content:
            "In the poem *Lokasenna* (\"Loki's Quarrel\"), Loki gatecrashes a feast and insults every god in turn, revealing their secrets. It's funny and vicious, and it marks the end of his place among the gods.",
        },
      ],
    },
    {
      id: "from-edda-to-the-big-screen",
      title: "From Edda to the big screen",
      kicker: "File #4: afterlife",
      blocks: [
        {
          type: "narrative",
          content:
            "At Ragnarök, Loki breaks free and sails against the gods with the giants. He and the watchman god Heimdall kill each other.\n\nSince the 1960s, comic books and later films have made Loki Thor's adopted brother and a charming villain. Neither detail is in the medieval sources — Loki is Odin's blood-brother, not Thor's sibling — but they're why most people know his name.",
        },
        {
          type: "fact",
          heading: "No horns, either",
          content:
            "Horned Viking helmets come from 19th-century costume design, especially for Wagner's operas. No horned helmet has been found from the Viking age.",
        },
        { type: "related_story", storyId: "ragnarok", note: "See how it all ends — and begins again." },
      ],
    },
  ],
  summary: {
    discovered: [
      "Loki is a giant's son who lives among the gods; ancient sources don't give him an official domain.",
      "His early tricks usually create a problem and then fix it.",
      "His role in Baldr's death turns him from trickster to enemy.",
      "Much of the modern Loki comes from comics and films, not the Eddas.",
    ],
    takeaway: "Tricksters show how fragile order is — and how one clever, selfish voice can both save and wreck a world.",
  },
  sources: [
    { title: "Prose Edda (Gylfaginning, Skáldskaparmál)", author: "Snorri Sturluson (c. 1220)", type: "primary" },
    { title: "Poetic Edda (Lokasenna, Þrymskviða, Völuspá)", author: "Anonymous; Codex Regius manuscript (c. 1270)", type: "primary" },
    { title: "Edda", author: "Translated by Anthony Faulkes (Everyman, 1987)", type: "translation" },
    { title: "The Poetic Edda", author: "Translated by Carolyne Larrington (Oxford World's Classics, 1996)", type: "translation" },
  ],
  editorial: { status: "pending_review", note: "Pilot story awaiting specialist review; reference links will be added once verified." },
  publicationStatus: "published",
  publishedAt: "2026-11-22",
};

export const ragnarok = {
  id: "ragnarok",
  slug: "what-does-ragnarok-mean",
  title: "What Does Ragnarök Mean?",
  subtitle: "The end of the world — and what grows after",
  hook: "Three winters with no summer. A wolf that swallows the sun. And then, surprisingly, a green new world.",
  introduction: "The Norse end of the world, told as a countdown.",
  culture: "norse",
  category: "mythology",
  topics: ["mythology", "mysteries"],
  readingTime: 3,
  featured: false,
  tags: ["end of the world", "Fenrir", "Odin", "Thor", "Völuspá"],
  cover: { illustration: "serpent-ring", accent: "verdigris", motif: "flames" },
  defaultMode: "scroll",
  characters: ["odin", "thor", "loki"],
  relatedStories: ["loki", "anubis"],
  chapters: [
    {
      id: "the-word",
      title: "The word",
      kicker: "Fate of the gods",
      blocks: [
        {
          type: "narrative",
          dropCap: true,
          content:
            "*Ragnarök* is Old Norse for \"the fate (or doom) of the gods\". Some medieval sources use a similar word, *ragnarøkkr*, \"twilight of the gods\" — the version Wagner borrowed for his opera *Götterdämmerung*.",
        },
        {
          type: "timeline",
          heading: "The countdown",
          items: [
            { label: "First", title: "Fimbulwinter", text: "Three winters in a row with no summer between them. Families turn on each other." },
            { label: "Then", title: "Bonds break", text: "The wolf Fenrir breaks free; Loki escapes; the world serpent rises from the sea." },
            { label: "Battle", title: "The last fight", text: "Fenrir swallows Odin. Thor kills the serpent, walks nine steps and dies of its venom." },
            { label: "Fire", title: "Surtr", text: "The fire giant Surtr sets the world ablaze, and the earth sinks into the sea." },
            { label: "After", title: "Green again", text: "A new earth rises. A few gods return, and two humans, Líf and Lífþrasir, survive to begin again." },
          ],
        },
        {
          type: "callout",
          variant: "highlight",
          heading: "Not quite the end",
          content: "Ragnarök is often described as total destruction, but the poem Völuspá ends with renewal. It's an ending and a beginning.",
        },
        { type: "related_story", storyId: "loki", note: "Meet the trickster who leads the giants into battle." },
      ],
    },
  ],
  summary: {
    discovered: [
      "Ragnarök means 'fate of the gods'.",
      "It begins with a terrible winter and ends in fire and flood.",
      "A new world rises afterwards.",
    ],
    takeaway: "Even the Norse end of the world leaves room for spring.",
  },
  sources: [
    { title: "Völuspá (Poetic Edda)", author: "Anonymous", type: "primary" },
    { title: "Gylfaginning (Prose Edda)", author: "Snorri Sturluson (c. 1220)", type: "primary" },
    { title: "Norse Mythology: A Guide to the Gods, Heroes, Rituals, and Beliefs", author: "John Lindow (2001)", type: "secondary" },
  ],
  editorial: { status: "pending_review", note: "Pilot story awaiting specialist review; reference links will be added once verified." },
  publicationStatus: "published",
  publishedAt: "2026-11-24",
};

export const anubis = {
  id: "anubis",
  slug: "who-was-anubis",
  title: "Who Was Anubis?",
  subtitle: "The guide at the edge of the afterlife",
  hook: "He has the head of a black canine and stands beside a scale. But Anubis was a protector, not a monster — and black meant life.",
  introduction: "A short guide to one of ancient Egypt's most recognisable gods.",
  culture: "egypt",
  category: "mythology",
  topics: ["mythology", "symbols", "traditions"],
  readingTime: 3,
  featured: false,
  tags: ["afterlife", "mummification", "weighing of the heart", "Osiris"],
  cover: { illustration: "anubis", accent: "gold", motif: "hatch" },
  defaultMode: "scroll",
  characters: ["anubis"],
  relatedStories: ["ragnarok", "medusa"],
  chapters: [
    {
      id: "guardian",
      title: "Guardian of the dead",
      kicker: "A protector with a canine head",
      blocks: [
        { type: "character_card", characterId: "anubis" },
        {
          type: "narrative",
          dropCap: true,
          content:
            "Wild dogs and jackal-like animals prowled the desert cemeteries of ancient Egypt. Perhaps that is why the god who protected the dead took their shape. Anubis watched over tombs and over the work of [[embalming|Preserving a body through mummification, so the dead person could live on in the afterlife.]].\n\nIn the earliest religious texts, he is the main god of the dead. Later, the god Osiris took over that role, and Anubis became his helper.",
        },
        {
          type: "fact",
          heading: "Black is good",
          content:
            "Anubis is painted black — not because he was sinister, but because black was the colour of the rich Nile silt that brought crops back each year. Black meant fertility and rebirth.",
        },
      ],
    },
    {
      id: "weighing",
      title: "The weighing of the heart",
      kicker: "The final test",
      blocks: [
        {
          type: "comic",
          panels: [
            { illustration: "anubis", caption: "Anubis leads the dead person into the Hall of Two Truths." },
            { illustration: "scale", caption: "Their heart is placed on a scale against the feather of Ma'at — truth and order." },
            { illustration: "scroll", caption: "The god Thoth writes down the result." },
            { illustration: "lotus", caption: "A light heart passes on to the afterlife. A heavy one is eaten by Ammit, part crocodile, part lion, part hippo." },
          ],
        },
        {
          type: "fact",
          heading: "The animal",
          content:
            "Anubis has long been called a jackal-headed god. A 2015 genetic study found that Egypt's \"golden jackal\" is actually a distinct species, now called the African golden wolf.",
        },
      ],
    },
  ],
  summary: {
    discovered: [
      "Anubis protected cemeteries and oversaw mummification.",
      "He was originally the chief god of the dead, before Osiris.",
      "He guides the dead to the weighing of the heart.",
      "His black colour symbolised fertile soil and rebirth.",
    ],
    takeaway: "In ancient Egypt, the guardian of death was also a promise of renewal.",
  },
  sources: [
    { title: "The Book of the Dead (Spell 125)", author: "Ancient Egyptian funerary texts (New Kingdom onwards)", type: "primary" },
    { title: "The Complete Gods and Goddesses of Ancient Egypt", author: "Richard H. Wilkinson (2003)", type: "secondary" },
  ],
  editorial: { status: "pending_review", note: "Pilot story awaiting specialist review; reference links will be added once verified." },
  publicationStatus: "published",
  publishedAt: "2026-11-26",
};

export const anansi = {
  id: "anansi",
  slug: "anansi-and-the-sky-gods-stories",
  title: "Anansi and the Sky God's Stories",
  subtitle: "How a spider bought every story in the world",
  hook: "All the stories belonged to the sky god. The price was four impossible captures. The buyer was a spider.",
  introduction:
    "A tale from the Akan peoples of present-day Ghana, part of a living storytelling tradition that crossed the Atlantic.",
  culture: "africa",
  category: "folklore",
  topics: ["folklore", "traditions"],
  readingTime: 4,
  featured: true,
  tags: ["Akan", "Ghana", "trickster", "spider", "storytelling", "Caribbean"],
  cover: { illustration: "spider", accent: "gold", motif: "web" },
  defaultMode: "chapters",
  characters: ["anansi"],
  relatedStories: ["loki", "kitsune", "change"],
  chapters: [
    {
      id: "the-price",
      title: "The price",
      kicker: "A deal with Nyame",
      blocks: [
        {
          type: "narrative",
          dropCap: true,
          content:
            "Long ago, all stories belonged to [[Nyame|The sky god of the Akan peoples.]], the sky god. Anansi the spider climbed up to ask what they would cost.\n\nNyame laughed. Great kings had tried and failed. But he named his price: Onini the python, Osebo the leopard, Mmoboro the hornets, and Mmoatia, a fairy no one ever saw.",
        },
        { type: "character_card", characterId: "anansi" },
      ],
    },
    {
      id: "four-captures",
      title: "Four impossible captures",
      kicker: "Brains over size",
      blocks: [
        {
          type: "comic",
          title: "Anansi's plan",
          panels: [
            { illustration: "python", caption: "Anansi argues aloud: is the python longer than a palm branch? Onini stretches out to prove it — and Anansi ties him to the branch." },
            { illustration: "pit", caption: "He digs a pit on the leopard's path. Osebo falls in, and Anansi 'helps' him out — straight into a trap." },
            { illustration: "gourd", caption: "He splashes the hornets' nest and shouts that it's raining. The hornets fly into his dry gourd for shelter." },
            { illustration: "gum-doll", caption: "He carves a doll, covers it in sticky gum and sets out yams. Mmoatia slaps the rude doll — and sticks fast." },
          ],
        },
        {
          type: "narrative",
          content:
            "Anansi carried all four up to Nyame. The sky god kept his word, and from that day the stories belonged to Anansi. That is why, in Akan tradition, folk tales are called *Anansesem* — spider stories.",
        },
      ],
    },
    {
      id: "across-the-ocean",
      title: "Across the ocean",
      kicker: "A story that survived",
      blocks: [
        {
          type: "narrative",
          content:
            "Enslaved Africans carried Anansi across the Atlantic. In the Caribbean he is still a favourite trickster; in parts of the southern United States he became \"Aunt Nancy\". Sticky-figure stories like the gum doll appear in many traditions across Africa and the Americas.",
        },
        {
          type: "callout",
          variant: "context",
          heading: "Whose story is this?",
          content:
            "Anansi tales belong to living Akan and Caribbean storytelling traditions, and every teller adds something. This retelling follows the version recorded by R. S. Rattray in the 1920s — a colonial-era collector, so his framing deserves a critical eye.",
        },
        { type: "related_story", storyId: "loki", note: "Another trickster, a whole world away." },
      ],
    },
  ],
  summary: {
    discovered: [
      "In this Akan tale, the sky god Nyame owned all stories.",
      "Anansi bought them by capturing a python, a leopard, hornets and a fairy using only his wits.",
      "Folk tales are called Anansesem, 'spider stories'.",
      "Anansi stories travelled to the Caribbean and the Americas.",
    ],
    takeaway: "Stories are treasure — and they belong to whoever is clever enough to keep telling them.",
  },
  sources: [
    { title: "Akan-Ashanti Folk-Tales", author: "R. S. Rattray (1930)", type: "secondary", note: "Colonial-era collection recorded with Akan tellers." },
    { title: "A Story, a Story", author: "Gail E. Haley (1970)", type: "retelling", note: "Picture-book retelling." },
  ],
  editorial: { status: "pending_review", note: "Pilot story — seeking review by a scholar or storyteller from the Akan tradition." },
  publicationStatus: "published",
  publishedAt: "2026-11-28",
};
