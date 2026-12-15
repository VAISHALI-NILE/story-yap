// Prompts for the gallery plates generated with the Higgsfield API.
//
// Each key matches an illustration name used in src/content, so a generated
// plate replaces the hand-drawn SVG wherever that subject appears (story
// covers, character portraits, in-story illustrations). Anything without a
// plate keeps its SVG drawing.
//
// Each culture's plates use that culture's own historical art tradition, like
// the rooms of a museum. Living traditions are described with care: no
// caricature, no invented sacred symbols, no text.

export const model = {
  endpoint: "recraft/v4.1/text-to-image",
  label: "Recraft V4.1 via Higgsfield",
  aspect_ratio: "4:5",
  output_format: "webp",
  // Museum palette: oxblood, lapis, gold leaf, verdigris, sepia
  colors: [[126, 42, 48], [43, 70, 122], [200, 164, 90], [72, 104, 90], [106, 90, 70]],
  background: [241, 234, 219],
};

export const traditions = {
  india:
    "painted in the manner of an 18th-century Pahari miniature: flat mineral pigments, fine brushwork, delicate gold details, stylised landscape, gentle dignified faces",
  greece:
    "painted in the manner of an ancient Greek red-figure vase painting translated to paper: elegant profile figures in warm terracotta tones, fine black line detail, meander-free plain ground",
  japan:
    "in the manner of an Edo-period ukiyo-e woodblock print: confident outlines, flat areas of colour, subtle wood-grain texture, washi paper",
  norse:
    "in the manner of a medieval Icelandic manuscript illumination: brown ink line, muted earth pigments, touches of gold, carved-wood interlace accents",
  egypt:
    "in the manner of a New Kingdom tomb wall painting: flat figures in profile, ochre, lapis blue and malachite pigments on pale plaster",
  china:
    "in the manner of a Song-dynasty ink and colour painting on silk: soft washes, fine brush lines, generous empty space",
  africa:
    "as a hand-coloured copperplate engraving from an old natural-history folio: fine cross-hatching, restrained watercolour washes",
};

const finish =
  "single subject centred, plain aged-paper background, museum archive plate, high craft, no text, no letters, no captions, no signature, no frame, no border, no watermark";

// subject: what is depicted. culture: which tradition styles it.
export const plates = {
  // India: Mahabharata
  "karna-portrait": { culture: "india", subject: "portrait of Karna, a noble young warrior-archer with radiant golden earrings and a golden breastplate fused to his chest, a sun disc glowing behind his head, calm and melancholy expression" },
  "arjuna-portrait": { culture: "india", subject: "portrait of Arjuna, a focused young archer prince holding a great bow, wearing a jewelled crown, poised and determined" },
  "krishna-portrait": { culture: "india", subject: "respectful devotional portrait of Krishna with blue skin, a peacock feather in his crown, holding a flute, serene gentle smile, yellow garment" },
  "kunti-portrait": { culture: "india", subject: "portrait of Queen Kunti, a dignified woman in a draped veil and simple jewellery, thoughtful and sorrowful expression" },
  "duryodhana-portrait": { culture: "india", subject: "portrait of Duryodhana, a proud crowned prince with a heavy golden mace resting on his shoulder, confident stern gaze" },
  "drona-portrait": { culture: "india", subject: "portrait of Drona, an elderly teacher of archery with a long white beard and hair tied in a topknot, holding a bow, wise and severe" },
  sun: { culture: "india", subject: "Surya the sun god riding a golden chariot drawn by seven horses across the sky, radiant halo, majestic" },
  "chariot-wheel": { culture: "india", subject: "a great wooden war-chariot wheel sinking into muddy earth on a battlefield, broken arrows around it, dramatic and solemn" },
  "bird-target": { culture: "india", subject: "a small carved wooden bird perched high on a tree branch as an archery target, an arrow aimed at its eye, prince archers' practice ground below" },

  // Greece
  "medusa-portrait": { culture: "greece", subject: "portrait of Medusa as a tragic young woman with living serpents for hair, sorrowful dignified expression, not monstrous" },
  "athena-portrait": { culture: "greece", subject: "portrait of Athena wearing a tall crested helmet, holding a spear and shield, an owl on her shoulder, wise and composed" },
  "perseus-portrait": { culture: "greece", subject: "portrait of Perseus, a young hero with a winged cap and a curved sword, holding a polished bronze shield" },
  "zeus-portrait": { culture: "greece", subject: "portrait of Zeus, a bearded king of the gods holding a thunderbolt, enthroned, commanding presence" },
  "pandora-portrait": { culture: "greece", subject: "portrait of Pandora, a young woman holding a large lidded clay storage jar (pithos), curious expression" },
  "achilles-portrait": { culture: "greece", subject: "portrait of Achilles, a young warrior in a crested bronze helmet with a round shield and spear" },
  "odysseus-portrait": { culture: "greece", subject: "portrait of Odysseus, a bearded clever traveller in a felt sailor's cap, a ship's oar beside him, knowing smile" },
  "gorgon-mask": { culture: "greece", subject: "a gorgoneion: the face of a gorgon with serpent hair as a protective round emblem on a bronze shield" },
  jar: { culture: "greece", subject: "a large ancient Greek clay storage jar (pithos) with its lid slightly open, small winged shadows escaping, a single tiny light of hope remaining inside" },
  "heel-arrow": { culture: "greece", subject: "a heroic bronze-age warrior's heel struck by a single arrow, a sandal strap, falling helmet, the moment of the fatal shot" },
  "trojan-horse": { culture: "greece", subject: "the great wooden horse of Troy on wheels outside the city walls at dusk, a small hatch in its belly" },

  // Norse
  "loki-portrait": { culture: "norse", subject: "portrait of Loki, a sly shape-shifting trickster with a sharp grin, flame-red hair and a serpent coiled on his arm" },
  "odin-portrait": { culture: "norse", subject: "portrait of Odin, a one-eyed elder in a wide-brimmed hat and cloak with a spear, two ravens on his shoulders" },
  "thor-portrait": { culture: "norse", subject: "portrait of Thor, a red-bearded strong god holding the short-handled hammer Mjolnir, lightning in the sky" },
  "serpent-ring": { culture: "norse", subject: "the world serpent Jormungandr encircling the world, biting its own tail, waves of the ocean around it" },

  // Japan (Shinto is a living tradition: describe with respect)
  "amaterasu-portrait": { culture: "japan", subject: "respectful portrait of Amaterasu, the sun goddess, emerging radiant from a rock cave, holding a bronze mirror, light streaming out, serene" },
  "susanoo-portrait": { culture: "japan", subject: "portrait of Susanoo, a wild-haired storm god with a sword, crashing sea waves behind him, fierce but heroic" },
  kitsune: { culture: "japan", subject: "a graceful white fox with nine flowing tails sitting beside a vermilion torii gate, fox-fire flames floating nearby" },
  "three-kami": { culture: "japan", subject: "three divine siblings born from water: a radiant sun goddess, a quiet moon god and a storm god, standing by a river" },

  // Egypt
  anubis: { culture: "egypt", subject: "Anubis with the head of a black jackal, kneeling to weigh a heart against a feather on golden scales, solemn and protective" },

  // China (Chang'e is part of living festival tradition)
  "change-portrait": { culture: "china", subject: "portrait of Chang'e, a graceful woman in flowing silk robes floating up towards a full moon, a jade rabbit at her feet" },
  "moon-rabbit": { culture: "china", subject: "the jade rabbit pounding elixir with a pestle in a mortar on the full moon, cassia tree beside it" },

  // West Africa (Akan; living tradition: no invented ritual imagery)
  spider: { culture: "africa", subject: "Anansi as a clever spider weaving a web between two branches, holding a small wooden box of stories, under a wide sky" },
};

export function promptFor(key) {
  const p = plates[key];
  if (!p) throw new Error(`Unknown plate: ${key}`);
  return `${p.subject}, ${traditions[p.culture]}, ${finish}`;
}
