// Static content source: reads the JavaScript content in src/content.
import { stories, characters, collections, cultures, topics, discoveries } from "../../content/index.js";

const byId = (list) => new Map(list.map((x) => [x.id, x]));
const storyMap = byId(stories);
const storySlugMap = new Map(stories.map((s) => [s.slug, s]));
const characterMap = byId(characters);
const collectionSlugMap = new Map(collections.map((c) => [c.slug, c]));

export const staticSource = {
  name: "static",
  async listStories() {
    return stories;
  },
  async findStory(slugOrId) {
    return storySlugMap.get(slugOrId) ?? storyMap.get(slugOrId) ?? null;
  },
  async listCharacters() {
    return characters;
  },
  async findCharacter(id) {
    return characterMap.get(id) ?? null;
  },
  async listCollections() {
    return collections;
  },
  async findCollection(slugOrId) {
    return collectionSlugMap.get(slugOrId) ?? collections.find((c) => c.id === slugOrId) ?? null;
  },
  async listCultures() {
    return cultures;
  },
  async listTopics() {
    return topics;
  },
  async listDiscoveries() {
    return discoveries;
  },
};
