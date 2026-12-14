// Cultures and regions. `accent` maps to a design token colour.
// `living` marks traditions that are practised today, so the UI can
// remind readers that these are beliefs, not just "old tales".

export const cultures = [
  {
    id: "india",
    name: "India",
    label: "Indian Mythology",
    blurb: "Epics where gods argue, heroes doubt themselves and every choice has a cost.",
    description:
      "Stories from the Sanskrit epics, the Puranas and regional traditions across the Indian subcontinent. Many of these figures are worshipped today, so the stories are living tradition as well as literature.",
    accent: "gold",
    emblem: "sun",
    living: true,
  },
  {
    id: "greece",
    name: "Greece",
    label: "Greek Mythology",
    blurb: "Jealous gods, clever heroes, and monsters who were not always monsters.",
    description:
      "Myths told and retold by ancient Greek poets, playwrights and mythographers — and then by the Romans, who often changed the details.",
    accent: "lapis",
    emblem: "jar",
    living: false,
  },
  {
    id: "japan",
    name: "Japan",
    label: "Japanese Folklore",
    blurb: "Sun goddesses, shape-shifting foxes and spirits living in everyday things.",
    description:
      "Myths from Japan's oldest chronicles alongside centuries of folk belief. Shinto kami such as Amaterasu are still honoured at shrines today.",
    accent: "oxblood",
    emblem: "kitsune",
    living: true,
  },
  {
    id: "norse",
    name: "Norse regions",
    label: "Norse Mythology",
    blurb: "A doomed world tree, a one-eyed wanderer and a trickster who can't help himself.",
    description:
      "Myths of the pre-Christian Scandinavian peoples, mostly preserved in Icelandic manuscripts written down in the 1200s — after the region had become Christian.",
    accent: "verdigris",
    emblem: "hammer",
    living: false,
  },
  {
    id: "egypt",
    name: "Egypt",
    label: "Egyptian Mythology",
    blurb: "Gods with animal heads, a journey through the night and a heart on a scale.",
    description:
      "Beliefs that developed over three thousand years of ancient Egyptian history, recorded in tomb inscriptions, papyri and temple walls.",
    accent: "gold",
    emblem: "anubis",
    living: false,
  },
  {
    id: "china",
    name: "China",
    label: "Chinese Mythology",
    blurb: "Ten suns, an elixir of immortality and a rabbit who lives on the moon.",
    description:
      "Myths and legends recorded in early Chinese texts and kept alive through festivals, opera and family storytelling.",
    accent: "oxblood",
    emblem: "moon-rabbit",
    living: true,
  },
  {
    id: "celtic",
    name: "Celtic traditions",
    label: "Celtic Traditions",
    blurb: "Otherworlds, shape-shifters and heroes from Ireland, Wales and beyond.",
    description:
      "Medieval Irish and Welsh literature and the folklore of Celtic-speaking regions. Stories are in preparation.",
    accent: "verdigris",
    emblem: "spiral",
    living: true,
  },
  {
    id: "africa",
    name: "African traditions",
    label: "African Traditions",
    blurb: "Tricksters, sky gods and the storytellers who kept them alive.",
    description:
      "Africa holds thousands of distinct oral traditions. We name the specific people and region for every story rather than treating the continent as one culture.",
    accent: "gold",
    emblem: "spider",
    living: true,
  },
  {
    id: "americas",
    name: "Americas & Indigenous traditions",
    label: "Indigenous Americas",
    blurb: "Traditions that belong to living nations — told with their permission and voices.",
    description:
      "Many Indigenous stories are sacred or belong to specific communities. We are building this section slowly, with community sources, rather than retelling stories we have no right to tell.",
    accent: "oxblood",
    emblem: "feather",
    living: true,
  },
  {
    id: "world",
    name: "Other world cultures",
    label: "Other World Cultures",
    blurb: "Everything else on the map — and there's a lot of map.",
    description: "Stories from cultures not yet listed above. Coming chapter by chapter.",
    accent: "verdigris",
    emblem: "compass",
    living: true,
  },
];

export const topics = [
  { id: "mythology", name: "Mythology", blurb: "Sacred stories about gods, creation and the order of the world." },
  { id: "folklore", name: "Folklore", blurb: "Tales, creatures and beliefs passed along by ordinary people." },
  { id: "epics", name: "Epics", blurb: "Long poems about heroes, wars and impossible choices." },
  { id: "history", name: "History & legend", blurb: "Where real places and events blur into storytelling." },
  { id: "symbols", name: "Symbols", blurb: "Objects and images that carry a whole story inside them." },
  { id: "expressions", name: "Expressions", blurb: "Everyday phrases with surprisingly old stories behind them." },
  { id: "traditions", name: "Traditions", blurb: "Festivals and customs that keep a story alive." },
  { id: "mysteries", name: "Ancient mysteries", blurb: "Questions scholars are still arguing about." },
];

// What kind of material a story is. Shown on every story so readers can
// tell myth, folklore, epic literature and history apart.
export const storyKinds = {
  mythology: "Mythology — a sacred or traditional story about gods and the origins of things. Not a historical record.",
  folklore: "Folklore — tales and beliefs passed on by communities, often in many local versions.",
  epics: "Epic literature — a long traditional poem. Its characters are revered by many, but the events are not historical record.",
  history: "History & legend — a story set around real places, where the historical evidence is limited or debated.",
  expressions: "Expression — the story behind a phrase we still use, drawn from myth or literature.",
  symbols: "Symbol — the story behind an object or image that became shorthand for an idea.",
};

// The six cards on the homepage "Pick your curiosity" section.
export const homeCategories = [
  { id: "india", title: "Indian Mythology", href: "/explore?culture=india", filter: { culture: "india" }, emblem: "karna-portrait", accent: "gold", blurb: "Epics where even the heroes have doubts." },
  { id: "greece", title: "Greek Mythology", href: "/explore?culture=greece", filter: { culture: "greece" }, emblem: "medusa-portrait", accent: "lapis", blurb: "Gods behaving badly, monsters with backstories." },
  { id: "japan", title: "Japanese Folklore", href: "/explore?culture=japan", filter: { culture: "japan" }, emblem: "kitsune", accent: "oxblood", blurb: "Foxes, kami and a sun that hid in a cave." },
  { id: "norse", title: "Norse Mythology", href: "/explore?culture=norse", filter: { culture: "norse" }, emblem: "hammer", accent: "verdigris", blurb: "Frost, ravens and the end of the world (and after)." },
  { id: "egypt", title: "Egyptian Mythology", href: "/explore?culture=egypt", filter: { culture: "egypt" }, emblem: "anubis", accent: "gold", blurb: "A jackal guide and a heart weighed against a feather." },
  { id: "folklore", title: "World Folklore", href: "/explore?topic=folklore", filter: { topic: "folklore" }, emblem: "spider", accent: "verdigris", blurb: "Tricksters and moon-dwellers from everywhere." },
];
