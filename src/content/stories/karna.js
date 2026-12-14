// The Tragedy of Karna — the flagship long-form story.
// Format: eight chapters mixing narrative, comic panels, character cards,
// a timeline, a quote and "versions differ" notes.

const karna = {
  id: "karna",
  slug: "the-tragedy-of-karna",
  title: "The Tragedy of Karna",
  subtitle: "The greatest warrior who never knew who he was",
  hook: "A prince set adrift in a basket, raised by a charioteer, mocked for his birth — and on the wrong side of a war against his own brothers.",
  introduction:
    "Karna is one of the most loved and argued-about figures of the Mahabharata, the vast Sanskrit epic of India. His story asks an old question that still stings: does who you are depend on how you were born, or on what you do?",
  culture: "india",
  category: "epics",
  topics: ["epics", "mythology"],
  readingTime: 7,
  featured: true,
  tags: ["Mahabharata", "identity", "loyalty", "archery", "tragic hero"],
  cover: { illustration: "karna-portrait", accent: "mustard", motif: "rays" },
  defaultMode: "scroll",
  characters: ["karna", "kunti", "surya", "duryodhana", "arjuna", "krishna"],
  relatedStories: ["arjuna-birds-eye", "amaterasu", "achilles-heel"],
  chapters: [
    {
      id: "before-the-beginning",
      title: "Before the beginning",
      kicker: "A princess, a mantra and the sun",
      blocks: [
        {
          type: "narrative",
          dropCap: true,
          content:
            "Long before the great war, a young princess named [[Kunti|Also called Pritha. She would later marry King Pandu and become mother of three of the five Pandava brothers.]] looked after a famously short-tempered sage, [[Durvasa|A sage known in many stories for his blessings — and his curses.]]. Pleased with her care, he gave her a gift: a mantra that could call down any god, who would give her a child.\n\nKunti was curious, and very young. She whispered the mantra to the rising sun, just to see. [[Surya|The sun god.]] appeared before her — and a mantra, once spoken, could not be undone.",
        },
        {
          type: "illustration",
          illustration: "sun",
          caption: "Surya, the sun, answering a mantra that was only meant as a test.",
          alt: "Ink drawing of a sun with a calm face and wavy rays",
          accent: "mustard",
          layout: "inset",
        },
        {
          type: "narrative",
          content:
            "A son was born, shining, wearing golden armour and earrings that were part of his body — the [[kavacha and kundala|Natural armour and earrings, gifts from his father. As long as he wore them, he was said to be almost impossible to kill.]].\n\nKunti was unmarried. Terrified of the scandal, she placed the baby in a basket and set it on the river. The epic lingers on her grief as the basket drifts away.",
        },
        {
          type: "character_card",
          characterId: "kunti",
          note: "Kunti keeps this secret for most of her life.",
        },
      ],
    },
    {
      id: "a-child-without-an-identity",
      title: "A child without an identity",
      kicker: "Found by a charioteer",
      blocks: [
        {
          type: "narrative",
          content:
            "Downriver, a charioteer named Adhiratha and his wife Radha found the basket. They had no children, and they took the baby home as their own. They called him Vasusena; the world would call him Radheya, \"son of Radha\", and later Karna.\n\nIn the world of the epic, birth decided almost everything. Adhiratha was a [[suta|A charioteer — a respected but lower-ranked community in the epic's social order, below the warrior princes (kshatriyas).]]. A charioteer's son could drive a warrior's chariot. He was not supposed to become the warrior.",
        },
        {
          type: "fact",
          heading: "Did you know?",
          content:
            "The Mahabharata is roughly ten times the length of the Iliad and Odyssey combined. Karna's story is scattered across several of its eighteen books, which is one reason it is told so differently by different storytellers.",
        },
      ],
    },
    {
      id: "the-dream-of-becoming-a-warrior",
      title: "The dream of becoming a warrior",
      kicker: "A lie, a bee and a curse",
      blocks: [
        {
          type: "narrative",
          content:
            "Karna wanted to be an archer, and he was gifted. He sought out [[Parashurama|A legendary warrior-sage, counted by many Hindus as an avatar of Vishnu, who taught weapons only to Brahmins.]], the great teacher of weapons — but Parashurama only taught Brahmins. Karna let him believe he was one.",
        },
        {
          type: "comic",
          title: "The bee",
          panels: [
            { illustration: "sleeping-teacher", caption: "One afternoon the old teacher fell asleep with his head in Karna's lap." },
            { illustration: "bee", caption: "An insect began to bore into Karna's thigh. He didn't move — moving would wake his teacher.", speech: "…" },
            { illustration: "angry-sage", caption: "Parashurama woke to find Karna bleeding. No Brahmin, he said, could bear such pain so calmly. Only a warrior could.", speech: "Who are you really?" },
            { illustration: "broken-bow", caption: "Feeling deceived, he cursed Karna: his greatest knowledge would fail him at the moment he needed it most." },
          ],
        },
        {
          type: "callout",
          variant: "versions",
          heading: "Versions differ",
          content:
            "Popular retellings and TV series often show the teacher Drona refusing Karna because of his birth. The Sanskrit text itself mentions Karna among the young men around Drona's school. Both versions agree on the larger point: Karna was never fully accepted.",
        },
        {
          type: "narrative",
          content:
            "There was a second curse. Practising archery, Karna accidentally killed a Brahmin's cow. The owner cursed him too: in his most important battle, the earth would swallow his chariot wheel.",
        },
      ],
    },
    {
      id: "rejected-by-society",
      title: "Rejected by society",
      kicker: "The tournament",
      blocks: [
        {
          type: "narrative",
          content:
            "Years later, the royal princes held a public tournament to show off their training. The star was [[Arjuna|Kunti's third son, and so — though no one knew it — Karna's younger half-brother.]]. The crowd roared as he performed feat after feat.\n\nThen a stranger in golden armour walked into the arena, repeated every one of Arjuna's feats, and challenged him to a duel.",
        },
        {
          type: "comic",
          title: "Who is your father?",
          panels: [
            { illustration: "karna-portrait", caption: "Karna steps forward to fight Arjuna, prince to prince.", speech: "Fight me." },
            { illustration: "teacher-pointing", caption: "The elder Kripa intervenes: a prince may only duel an equal. What is your lineage?", speech: "Tell us your family." },
            { illustration: "bowed-head", caption: "Karna, the charioteer's son, has no royal name to give. He lowers his head." },
            { illustration: "crown", caption: "Prince Duryodhana jumps up and crowns him king of Anga on the spot. Now he is a king.", speech: "Then I make him one!" },
          ],
        },
        {
          type: "narrative",
          content:
            "Arjuna's brother Bhima still laughed at him as a charioteer's son. Karna's foster father, old Adhiratha, hurried into the arena, and the newly crowned king bowed and touched his feet. It is one of the epic's most quietly powerful moments.",
        },
        {
          type: "callout",
          variant: "versions",
          heading: "Versions differ",
          content:
            "At the princess Draupadi's bridegroom contest, many retellings have her refuse Karna because of his birth. The oldest manuscripts are not consistent about this scene, and scholars still debate it.",
        },
      ],
    },
    {
      id: "the-friendship-with-duryodhana",
      title: "The friendship with Duryodhana",
      kicker: "Loyalty, for better and worse",
      blocks: [
        {
          type: "character_card",
          characterId: "duryodhana",
          note: "The epic's antagonist — and the only prince who stood up for Karna.",
        },
        {
          type: "narrative",
          content:
            "From that day, Karna's loyalty belonged to Duryodhana. It was the first time anyone with power had treated him as an equal, and he never forgot it.\n\nThat loyalty also pulled him into the worst of Duryodhana's deeds. When the Pandavas lost everything in a rigged game of dice, Karna was among those who humiliated their wife Draupadi in the royal hall. The Mahabharata does not make him a simple victim, and neither should we.",
        },
        {
          type: "callout",
          variant: "highlight",
          heading: "A complicated hero",
          content:
            "Karna is generous, brave and wronged — and also proud, bitter and sometimes cruel. That mix is exactly why readers have argued about him for two thousand years.",
        },
      ],
    },
    {
      id: "the-great-war",
      title: "The great war",
      kicker: "Two offers before the battle",
      blocks: [
        {
          type: "narrative",
          content:
            "As war between the Kauravas and Pandavas became certain, [[Krishna|Arjuna's friend and charioteer, worshipped by Hindus as an avatar of Vishnu.]] took Karna aside and told him the truth: he was Kunti's first son. If he joined the Pandavas, he would be the eldest brother — and the throne would be his.",
        },
        {
          type: "quote",
          text: "Radha and Adhiratha are my parents; they raised me with love. Duryodhana has trusted me for thirteen years. I cannot abandon them now, not even for a kingdom.",
          attribution: "Karna to Krishna",
          kind: "paraphrase",
          note: "Paraphrased from the Udyoga Parva (Book of Effort), not a direct translation.",
        },
        {
          type: "narrative",
          content:
            "Then Kunti herself came. Karna refused her too, but made a promise: he would not kill any of her sons except Arjuna. \"Either way,\" he told her, \"you will still have five sons.\"\n\nEarlier, the god Indra — Arjuna's father — had come to Karna disguised as a poor Brahmin and asked for his armour and earrings. Karna, famous for never refusing a request, knew it was a trick. He cut them from his own body and handed them over.",
        },
        {
          type: "timeline",
          heading: "Karna at Kurukshetra",
          items: [
            { label: "Days 1–10", title: "Sitting out", text: "Karna refuses to fight under the commander Bhishma after a quarrel, and joins only when Bhishma falls." },
            { label: "Day 14", title: "The one-use weapon", text: "He spends Indra's spear — saved for Arjuna — to stop the giant warrior Ghatotkacha." },
            { label: "Day 16", title: "Commander", text: "Karna leads the Kaurava army." },
            { label: "Day 17", title: "The duel", text: "Karna faces Arjuna at last." },
          ],
        },
      ],
    },
    {
      id: "the-tragedy-of-his-identity",
      title: "The tragedy of his identity",
      kicker: "Day seventeen",
      blocks: [
        {
          type: "illustration",
          illustration: "chariot-wheel",
          caption: "The curse catches up: a chariot wheel sinking into the earth.",
          alt: "Ink drawing of a spoked chariot wheel half sunk into the ground",
          accent: "terracotta",
          layout: "wide",
        },
        {
          type: "narrative",
          content:
            "In the duel with Arjuna, both curses landed at once. Karna's chariot wheel sank into the mud, and the words of his most powerful weapon slipped from his memory.\n\nHe climbed down to free the wheel and asked Arjuna to wait, as the rules of war required. Krishna answered by reminding them of the young Abhimanyu, killed by several warriors at once, and of Draupadi's humiliation. Where were the rules then? Arjuna shot, and Karna fell.",
        },
        {
          type: "narrative",
          content:
            "Only after the battle did Kunti tell her sons that the man they had killed was their eldest brother. The eldest Pandava, Yudhishthira, is overwhelmed by grief. The war's victors learn they have won by killing their own family.",
        },
      ],
    },
    {
      id: "why-karnas-story-still-matters",
      title: "Why Karna's story still matters",
      kicker: "Birth, merit and loyalty",
      blocks: [
        {
          type: "narrative",
          content:
            "Karna's life is a list of doors closed because of his birth — and of choices he made himself. Modern readers often see him as a symbol of talent denied by social hierarchy. Others see a man whose loyalty to a friend outweighed his sense of right and wrong.\n\nHe has inspired whole works of his own, such as Ramdhari Singh Dinkar's Hindi poem *Rashmirathi* (1952) and Shivaji Sawant's Marathi novel *Mrityunjaya* (1967), which retell the epic from Karna's side.",
        },
        {
          type: "fact",
          heading: "The name",
          content:
            "\"Karna\" is often linked to the Sanskrit word for \"ear\" — a nod, some say, to the earrings he was born with. Like many name meanings, this is a traditional explanation rather than a settled fact.",
        },
        {
          type: "related_story",
          storyId: "arjuna-birds-eye",
          note: "Meet Arjuna as a student — before the rivalry.",
        },
      ],
    },
  ],
  summary: {
    discovered: [
      "Karna was Kunti's first son, by the sun god Surya, abandoned at birth and raised by a charioteer's family.",
      "He was repeatedly refused recognition because of the family that raised him.",
      "Duryodhana's friendship gave him status — and tied him to the losing side of the war.",
      "He learned his true identity before the war and still chose loyalty.",
      "Two curses brought about his death in the duel with Arjuna, his own brother.",
    ],
    takeaway:
      "Karna's story is not about a perfect hero. It is about how much of a life is shaped by where we start — and how much by the choices we make anyway.",
  },
  sources: [
    { title: "The Mahabharata (Adi, Udyoga and Karna Parvas)", author: "Attributed to Vyasa", type: "primary", note: "Sanskrit epic, composed over several centuries; dates are debated." },
    { title: "The Mahabharata of Krishna-Dwaipayana Vyasa", author: "Translated by Kisari Mohan Ganguli (1883–1896)", type: "translation", note: "Complete English prose translation, now in the public domain." },
    { title: "The Mahabharata: A Shortened Modern Prose Version", author: "R. K. Narayan (1978)", type: "retelling" },
    { title: "Rashmirathi", author: "Ramdhari Singh Dinkar (1952)", type: "retelling", note: "Hindi epic poem centred on Karna." },
  ],
  editorial: {
    status: "pending_review",
    note: "Written for the Little Lore pilot. Awaiting review by a Mahabharata specialist; reference links will be added once verified.",
  },
  publicationStatus: "published",
  publishedAt: "2026-11-02",
};

export default karna;
