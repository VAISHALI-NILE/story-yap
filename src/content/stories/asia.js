// Stories from Japan, China and India (short form).

export const amaterasu = {
  id: "amaterasu",
  slug: "the-story-of-amaterasu",
  title: "The Story of Amaterasu",
  subtitle: "The day the sun went into hiding",
  hook: "When the sun goddess shut herself in a cave, the world went dark. Getting her out took a mirror, a rooster and the most famous dance in Japanese myth.",
  introduction:
    "This story comes from Japan's oldest surviving chronicles, the Kojiki and the Nihon Shoki, compiled in the early 700s. Amaterasu is still honoured in Shinto today.",
  culture: "japan",
  category: "mythology",
  topics: ["mythology", "traditions"],
  readingTime: 5,
  featured: true,
  tags: ["Shinto", "kami", "Kojiki", "sun", "Susanoo", "mirror"],
  cover: { illustration: "amaterasu-portrait", accent: "terracotta", motif: "rays" },
  defaultMode: "chapters",
  characters: ["amaterasu", "susanoo"],
  relatedStories: ["kitsune", "change", "karna"],
  chapters: [
    {
      id: "born-from-an-eye",
      title: "Born from an eye",
      kicker: "Three noble children",
      blocks: [
        {
          type: "narrative",
          dropCap: true,
          content:
            "The creator god [[Izanagi|One of the two kami who shaped the islands of Japan, with his partner Izanami.]] returned from a journey to the land of the dead and washed himself in a river. As he washed his left eye, Amaterasu, kami of the sun, was born. From his right eye came Tsukuyomi, the moon. From his nose came [[Susanoo|Kami of storms and the sea — wild, loud and destructive.]].\n\nAmaterasu was given the High Plain of Heaven to rule.",
        },
        {
          type: "illustration",
          illustration: "three-kami",
          caption: "Sun, moon and storm — three siblings with very different temperaments.",
          alt: "Ink drawing of a sun, a crescent moon and a storm cloud side by side",
          accent: "mustard",
          layout: "wide",
        },
      ],
    },
    {
      id: "the-storm-brother",
      title: "The storm brother",
      kicker: "Chaos in heaven",
      blocks: [
        { type: "character_card", characterId: "susanoo" },
        {
          type: "narrative",
          content:
            "Susanoo came to visit his sister and would not leave. He broke down the walls between her rice fields, filled in the ditches and fouled her sacred hall.\n\nThen he tore a hole in the roof of the hall where Amaterasu's attendants wove cloth for the gods, and threw in a flayed horse. In the panic, one of the weavers was killed.",
        },
      ],
    },
    {
      id: "the-cave",
      title: "The cave",
      kicker: "Darkness everywhere",
      blocks: [
        {
          type: "comic",
          title: "How to get the sun back",
          panels: [
            { illustration: "cave", caption: "Amaterasu shuts herself inside the Heavenly Rock Cave, Ame-no-Iwato. The world falls dark." },
            { illustration: "crowd-kami", caption: "The eight hundred myriad kami gather by a riverbed to make a plan." },
            { illustration: "rooster", caption: "They set roosters crowing, as if dawn were coming." },
            { illustration: "sakaki-mirror", caption: "They hang a mirror and strings of jewels on a sacred sakaki tree outside the cave." },
            { illustration: "dancer", caption: "Ame-no-Uzume dances on an upturned tub so wildly that the gods roar with laughter." },
            { illustration: "mirror", caption: "Curious, Amaterasu peeks out. She sees a dazzling light in the mirror — her own. A strong kami pulls her out, and a sacred rope seals the cave behind her." },
          ],
        },
        {
          type: "fact",
          heading: "The mirror today",
          content:
            "The mirror Yata no Kagami is one of the three imperial regalia of Japan, along with a sword and a jewel. It is never shown to the public; tradition holds it is kept at the Ise Grand Shrine.",
        },
      ],
    },
    {
      id: "why-it-still-matters",
      title: "Why it still matters",
      kicker: "A living tradition",
      blocks: [
        {
          type: "narrative",
          content:
            "Amaterasu is honoured at the Ise Grand Shrine, the most sacred site in Shinto. Ame-no-Uzume's dance is remembered as an origin of [[kagura|Sacred music and dance performed for the kami at Shinto shrines.]], and the straw rope across the cave mouth echoes the *shimenawa* ropes that mark sacred spaces at shrines across Japan.",
        },
        {
          type: "callout",
          variant: "context",
          heading: "A note on living belief",
          content:
            "For many people in Japan, Amaterasu is not a character in an old book but a kami honoured today. The Kojiki and Nihon Shoki were also compiled to support the imperial family's claim to descend from her — another reason to read them as both sacred story and political history.",
        },
        { type: "related_story", storyId: "kitsune", note: "Next: the fox messengers of the kami Inari." },
      ],
    },
  ],
  summary: {
    discovered: [
      "Amaterasu, the sun, was born from the left eye of the creator god Izanagi.",
      "Her brother Susanoo's rampage drove her into the Heavenly Rock Cave.",
      "The kami lured her out with roosters, a mirror, jewels and a joyful dance.",
      "She is still honoured at the Ise Grand Shrine.",
    ],
    takeaway: "Sometimes the light comes back not through force, but through laughter and curiosity.",
  },
  sources: [
    { title: "Kojiki (Records of Ancient Matters)", author: "Compiled by Ō no Yasumaro (712 CE)", type: "primary" },
    { title: "Nihon Shoki (Chronicles of Japan)", author: "Compiled 720 CE", type: "primary" },
    { title: "Kojiki, English translation", author: "Basil Hall Chamberlain (1882)", type: "translation" },
    { title: "Nihongi, English translation", author: "W. G. Aston (1896)", type: "translation" },
  ],
  editorial: { status: "pending_review", note: "Pilot story awaiting specialist review; reference links will be added once verified." },
  publicationStatus: "published",
  publishedAt: "2026-11-14",
};

export const kitsune = {
  id: "kitsune",
  slug: "what-exactly-is-a-kitsune",
  title: "What Exactly Is a Kitsune?",
  subtitle: "Foxes, tails and the shrine messengers of Inari",
  hook: "A fox that lives long enough grows another tail. With nine, it can see and hear anything in the world. Or so the stories say.",
  introduction: "A field guide to the fox of Japanese folklore — part animal, part spirit, part trickster.",
  culture: "japan",
  category: "folklore",
  topics: ["folklore", "traditions", "symbols"],
  readingTime: 3,
  featured: false,
  tags: ["fox", "Inari", "shape-shifter", "trickster", "yōkai"],
  cover: { illustration: "kitsune", accent: "terracotta", motif: "dots" },
  defaultMode: "scroll",
  characters: ["kitsune"],
  relatedStories: ["amaterasu", "anansi", "loki"],
  chapters: [
    {
      id: "field-guide",
      title: "A field guide to foxes",
      kicker: "Kitsune 101",
      blocks: [
        {
          type: "narrative",
          dropCap: true,
          content:
            "*Kitsune* is the ordinary Japanese word for fox. But in folklore, foxes are not ordinary. A fox who lives long enough gains magical power — and extra tails. The oldest and wisest have nine.",
        },
        {
          type: "timeline",
          heading: "The tail count",
          items: [
            { label: "1 tail", title: "A fox", text: "Clever, but just a fox." },
            { label: "A few tails", title: "Growing power", text: "Shape-shifting, illusions, fox-fire — little floating lights called kitsunebi." },
            { label: "9 tails", title: "Kyūbi no kitsune", text: "Ancient, golden or white, able to see and hear far across the world." },
          ],
        },
        {
          type: "fact",
          heading: "A very old etymology joke",
          content:
            "The 9th-century collection Nihon Ryōiki tells of a man who marries a woman who is secretly a fox. When she is discovered, he tells her to \"come and sleep\" — *kitsu-ne* — anyway. The tale is offered as the origin of the word.",
        },
      ],
    },
    {
      id: "good-fox-bad-fox",
      title: "Good fox, bad fox",
      kicker: "Messengers and tricksters",
      blocks: [
        {
          type: "narrative",
          content:
            "Some foxes are messengers of [[Inari|Kami of rice, agriculture and prosperity, honoured at tens of thousands of shrines across Japan.]]. Stone foxes guard Inari shrines in pairs, often holding a key or a jewel in their mouths. Other foxes are mischievous, possessing people or tricking travellers.",
        },
        {
          type: "callout",
          variant: "highlight",
          heading: "The killing stone",
          content:
            "Legend says the nine-tailed fox Tamamo-no-Mae was turned into a poisonous rock, the Sesshō-seki, near Nasu. In March 2022 the real rock was found split in two — prompting a wave of joking headlines that the fox was free.",
        },
        { type: "character_card", characterId: "kitsune" },
      ],
    },
  ],
  summary: {
    discovered: [
      "Kitsune means fox; folklore foxes gain power and tails with age.",
      "Fox messengers serve the kami Inari, and stone foxes guard Inari shrines.",
      "Fox tales range from loyal wives to dangerous tricksters.",
    ],
    takeaway: "In Japanese folklore the line between animal and spirit is thin — and foxes walk it best.",
  },
  sources: [
    { title: "Nihon Ryōiki", author: "Kyōkai (early 9th century)", type: "primary", note: "Early fox-wife tale." },
    { title: "Konjaku Monogatarishū", author: "Anonymous (c. 12th century)", type: "primary", note: "Collection with many fox tales." },
    { title: "The Fox and the Jewel: Shared and Private Meanings in Contemporary Japanese Inari Worship", author: "Karen A. Smyers (1999)", type: "secondary" },
  ],
  editorial: { status: "pending_review", note: "Pilot story awaiting specialist review; reference links will be added once verified." },
  publicationStatus: "published",
  publishedAt: "2026-11-16",
};

export const change = {
  id: "change",
  slug: "change-and-the-moon",
  title: "Chang'e and the Moon",
  subtitle: "Why there's a woman and a rabbit up there",
  hook: "Ten suns were scorching the earth. An archer shot down nine. His reward was a single pill of immortality — and it changed everything.",
  introduction: "A Chinese myth still remembered every year at the Mid-Autumn Festival.",
  culture: "china",
  category: "folklore",
  topics: ["folklore", "mythology", "traditions"],
  readingTime: 4,
  featured: false,
  tags: ["moon", "Mid-Autumn Festival", "Hou Yi", "Jade Rabbit", "mooncakes"],
  cover: { illustration: "moon-rabbit", accent: "dusk", motif: "dots" },
  defaultMode: "scroll",
  characters: ["change"],
  relatedStories: ["amaterasu", "anansi", "kitsune"],
  chapters: [
    {
      id: "ten-suns",
      title: "Ten suns",
      kicker: "An archer's reward",
      blocks: [
        {
          type: "narrative",
          dropCap: true,
          content:
            "Once, ten suns rose into the sky together, and the earth began to burn. The archer Hou Yi drew his bow and shot down nine of them, leaving just one.\n\nAs a reward, the [[Queen Mother of the West|Xiwangmu, a powerful goddess associated with immortality.]] gave him an elixir of immortality.",
        },
        {
          type: "comic",
          panels: [
            { illustration: "ten-suns", caption: "Ten suns. Far too many." },
            { illustration: "archer", caption: "Hou Yi shoots down nine." },
            { illustration: "elixir", caption: "His reward: a single dose of the elixir of life." },
          ],
        },
      ],
    },
    {
      id: "to-the-moon",
      title: "To the moon",
      kicker: "One elixir, two endings",
      blocks: [
        {
          type: "narrative",
          content:
            "Chang'e, Hou Yi's wife, swallowed the elixir. She became light as air and floated up and up, until she came to rest on the moon. There she lives in a cold, bright palace, with a jade rabbit pounding medicine beside her.",
        },
        {
          type: "callout",
          variant: "versions",
          heading: "Why did she take it?",
          content:
            "Early sources such as the Huainanzi (2nd century BCE) say she stole it. Many later and popular versions say she swallowed it to stop a thief from taking it, and Hou Yi set out offerings to her every year in grief. The festival tradition mostly follows the second, gentler version.",
        },
        { type: "character_card", characterId: "change" },
        {
          type: "fact",
          heading: "Real moon missions",
          content:
            "China's lunar exploration programme is named Chang'e, and its moon rovers are called Yutu — the Jade Rabbit.",
        },
        {
          type: "narrative",
          content:
            "On the night of the [[Mid-Autumn Festival|Held on the 15th day of the 8th lunar month, when the moon is said to be at its fullest.]], families gather to share mooncakes and look up at the full moon — and, some say, at Chang'e.",
        },
      ],
    },
  ],
  summary: {
    discovered: [
      "The archer Hou Yi shot down nine of ten suns.",
      "Chang'e swallowed the elixir of immortality and rose to the moon.",
      "Versions disagree about why she took it.",
      "She is remembered at the Mid-Autumn Festival.",
    ],
    takeaway: "A myth can soften over the centuries as the people who tell it change.",
  },
  sources: [
    { title: "Huainanzi, chapter 6", author: "Compiled under Liu An (c. 139 BCE)", type: "primary" },
  ],
  editorial: { status: "pending_review", note: "Pilot story — needs additional secondary sources and specialist review before final publication." },
  publicationStatus: "published",
  publishedAt: "2026-11-18",
};

export const arjunaBirdsEye = {
  id: "arjuna-birds-eye",
  slug: "arjuna-and-the-birds-eye",
  title: "Arjuna and the Bird's Eye",
  subtitle: "A two-minute lesson in focus",
  hook: "A teacher asked his students one question before letting them shoot. Only one gave the right answer.",
  introduction: "A short episode from the Mahabharata, often retold to children across India.",
  culture: "india",
  category: "epics",
  topics: ["epics"],
  readingTime: 2,
  featured: false,
  tags: ["Mahabharata", "Drona", "focus", "archery"],
  cover: { illustration: "bird-target", accent: "sage", motif: "rays" },
  defaultMode: "scroll",
  characters: ["arjuna", "drona"],
  relatedStories: ["karna"],
  chapters: [
    {
      id: "the-test",
      title: "The test",
      kicker: "What do you see?",
      blocks: [
        {
          type: "comic",
          title: "Drona's question",
          panels: [
            { illustration: "bird-target", caption: "The teacher Drona places a wooden bird high in a tree and calls his students one by one." },
            { illustration: "drona-portrait", caption: "To each he asks the same question before they shoot.", speech: "What do you see?" },
            { illustration: "tree", caption: "\"The tree. The branches. The bird. You, teacher. My brothers.\" Drona tells each of them to step aside." },
            { illustration: "arjuna-portrait", caption: "Arjuna answers last.", speech: "Only the bird's eye." },
            { illustration: "eye-target", caption: "\"Shoot,\" says Drona. The arrow strikes home." },
          ],
        },
        { type: "character_card", characterId: "drona" },
        {
          type: "callout",
          variant: "versions",
          heading: "Versions differ",
          content:
            "In the Sanskrit text Arjuna sees the bird's head; many retellings sharpen this to its eye. The lesson is the same.",
        },
        { type: "related_story", storyId: "karna", note: "The same student, years later, faces the rival he never knew was his brother." },
      ],
    },
  ],
  summary: {
    discovered: [
      "Drona tested his students' focus before an archery shot.",
      "Only Arjuna saw nothing but his target.",
    ],
    takeaway: "Skill starts with knowing exactly what you're aiming at.",
  },
  sources: [
    { title: "The Mahabharata, Adi Parva", author: "Attributed to Vyasa", type: "primary" },
    { title: "The Mahabharata of Krishna-Dwaipayana Vyasa", author: "Translated by Kisari Mohan Ganguli (1883–1896)", type: "translation" },
  ],
  editorial: { status: "pending_review", note: "Pilot story awaiting specialist review; reference links will be added once verified." },
  publicationStatus: "published",
  publishedAt: "2026-11-20",
};
