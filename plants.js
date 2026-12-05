export const filterGroups = [
  { title: { he: "1. בחרו סוג צמח", en: "1. Choose a plant type" }, input: "radio", keys: ["trees", "shrubs", "plants", "flowers", "climbers", "spreading"] },
  { title: { he: "2. בחרו תנאי אור", en: "2. Choose lighting" }, input: "checkbox", keys: ["sun", "partial", "shade", "shaded"] },
];

export const tags = {
  spreading: {
    he: "צמחים משתרעים ונשפכים", en: "Spreading and trailing plants", icon: "leaf",
    description: { he: "צמחים שגדלים לרוחב, מכסים את הקרקע או נשפכים מעבר לשולי עציץ ואדנית.", en: "Plants that grow outward, cover the ground, or trail over the edge of a pot or planter." },
  },
  climbers: {
    he: "מטפסים", en: "Climbing plants", icon: "leaf",
    description: { he: "צמחים שגדלים כלפי מעלה בעזרת תמיכה, סבכה או עמוד. התאימו את התמיכה לשיטת הטיפוס ולגודל הצמח.", en: "Plants that grow upward with support, a trellis, or a pole. Match the support to their climbing habit and mature size." },
  },
  plants: {
    he: "צמחים", en: "Plants", icon: "leaf",
    description: { he: "צמחי עלווה ותבלין שאינם מסווגים כאן כעצים, שיחים או פרחים.", en: "Foliage plants and herbs not listed here as trees, shrubs, or flowers." },
  },
  sun: {
    he: "שמש ישירה", en: "Direct sunlight", icon: "sun",
    description: { he: "כ־6 שעות שמש ישירה ביום או יותר. בקיץ הישראלי חשוב לבדוק התאמה לשמש צהריים.", en: "About 6 or more hours of direct sun daily. Check tolerance to harsh Israeli afternoon sun." },
  },
  partial: {
    he: "חצי צל", en: "Partial shade", icon: "partial",
    description: { he: "כ־3–6 שעות שמש ביום, רצוי בבוקר, וצל בשעות החמות.", en: "About 3–6 hours of sun daily, preferably in the morning, with shade during the hottest hours." },
  },
  shade: {
    he: "צל מואר", en: "Bright shade", icon: "shade",
    description: { he: "הרבה אור טבעי ללא שמש ישירה, למשל ליד חלון מואר. לא פינה חשוכה.", en: "Plenty of natural light without direct sun, such as near a bright window. Not a dark corner." },
  },
  shaded: {
    he: "מוצל", en: "Shaded", icon: "shade",
    description: { he: "מקום מוצל עם מעט אור שמש ישיר או ללא שמש ישירה. גם צמחי צל זקוקים לאור טבעי.", en: "A shaded location with little or no direct sunlight. Shade-tolerant plants still need natural light." },
  },
  balcony: {
    he: "מתאים למרפסת", en: "Balcony friendly", icon: "pot",
    description: { he: "יכול לגדול בעציץ עם ניקוז. התאימו את גודל העציץ וההגנה מרוח לצמח.", en: "Can grow in a container with drainage. Choose a suitable pot size and shelter from wind." },
  },
  garden: {
    he: "מתאים לגינה", en: "Garden friendly", icon: "leaf",
    description: { he: "מתאים לשתילה באדמה בחוץ, עם מרווח לצמיחה ותנאי אור מתאימים.", en: "Suitable for planting outdoors in the ground, with room to grow and the right light." },
  },
  indoor: {
    he: "בתוך הבית", en: "Indoor", icon: "home",
    description: { he: "מתאים לגידול בבית עם אור טבעי מתאים, הרחק מזרם מזגן ישיר.", en: "Suitable for growing inside with appropriate natural light, away from direct air-conditioning." },
  },
  drought: {
    he: "חסכוני במים", en: "Drought tolerant", icon: "water",
    description: { he: "זקוק לפחות מים לאחר התבססות. בעציץ ובחום כבד עדיין נדרשת השקיה.", en: "Needs less water once established. Containers and extreme heat still require watering." },
  },
  flowers: {
    he: "פרחים", en: "Flowers", icon: "flower",
    description: { he: "מוסיף פרחים בעונת הפריחה שלו, לא בהכרח לאורך כל השנה.", en: "Produces flowers in its flowering season, not necessarily throughout the year." },
  },
  trees: {
    he: "עצים", en: "Trees", icon: "tree",
    description: { he: "צמחים בעלי גזע וצמרת. חשוב להשאיר מקום לשורשים ולגודל העץ בבגרותו.", en: "Plants with a woody trunk and canopy. Allow space for roots and the tree's mature size." },
  },
  shrubs: {
    he: "שיחים", en: "Shrubs", icon: "hedge",
    description: { he: "צמחים מעוצים המסתעפים לרוב מבסיסם. הגובה והרוחב תלויים בזן, בתנאי הגידול ובגיזום.", en: "Woody plants that usually branch from the base. Height and width depend on variety, growing conditions, and pruning." },
  },
  fragrant: {
    he: "צמח ריחני", en: "Fragrant", icon: "leaf",
    description: { he: "בעל פרחים או עלים ריחניים, לעיתים בעיקר במגע או בעונת הפריחה.", en: "Has scented flowers or leaves, sometimes most noticeable when touched or during flowering." },
  },
};

export let plants = [];

export async function loadCatalog(fetchImpl = fetch) {
  const response = await fetchImpl(new URL("./plants.json", import.meta.url), { cache: "no-cache" });
  if (!response.ok) throw new Error(`Catalog load failed: ${response.status}`);
  setPlants(await response.json());
  return plants;
}

export function setPlants(next) {
  if (!Array.isArray(next) || !next.every((plant) => plant && typeof plant.id === "string")) {
    throw new Error("Invalid plant collection");
  }
  if (new Set(next.map((plant) => plant.id)).size !== next.length) throw new Error("Duplicate plant ID");
  plants = next;
}

export function getPlants({ query = "", selected = [], sort = "recommended", language = "he", collection = plants } = {}) {
  const normalize = (text) => text.normalize("NFKC").toLocaleLowerCase().trim();
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const result = collection.filter((plant) => {
    const text = normalize([
      plant.name.he, plant.name.en, plant.botanical,
      plant.description.he, plant.description.en, plant.light || "", plant.flowerColor || "", plant.growthType || "",
      ...plant.tags.flatMap((tag) => [tags[tag].he, tags[tag].en]),
    ].join(" "));
    return selected.every((tag) => plant.tags.includes(tag)) && words.every((word) => text.includes(word));
  });
  if (sort === "name") result.sort((a, b) => a.name[language].localeCompare(b.name[language], language));
  if (sort === "water") result.sort((a, b) => (a.water === null) - (b.water === null) || (a.water ?? 0) - (b.water ?? 0));
  return result;
}
