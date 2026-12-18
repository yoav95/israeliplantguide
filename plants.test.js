import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { getPlants, plants, setPlants, loadCatalog } from "./plants.js";
import { isFirebaseImage } from "./image-store.js";

const catalog = JSON.parse(readFileSync(new URL("./plants.json", import.meta.url), "utf8"));
setPlants(catalog);

test("catalog loads through an ordinary JSON request and remains intact after failed loads", async () => {
  try {
    setPlants([]);
    await loadCatalog(async () => Response.json(catalog));
    assert.deepEqual(plants, catalog);
    await assert.rejects(() => loadCatalog(async () => new Response("", { status: 404 })), /404/);
    await assert.rejects(() => loadCatalog(async () => Response.json({ plants: catalog })), /Invalid plant collection/);
    await assert.rejects(() => loadCatalog(async () => new Response("invalid JSON")), SyntaxError);
    assert.deepEqual(plants, catalog);
  } finally {
    setPlants(catalog);
  }
});

test("the supplied collection uses uploaded repository photos without invented watering", () => {
  assert.equal(plants.length, 55);
  assert.equal(new Set(plants.map((plant) => plant.id)).size, 55);
  assert.ok(plants.every((plant) => plant.water === null));
  const photographed = plants.filter((plant) => plant.image);
  assert.equal(photographed.length, 54);
  assert.ok(photographed.every((plant) => isFirebaseImage(plant.image) || (plant.image.startsWith("/images/uploads/") &&
    existsSync(new URL(`.${plant.image}`, import.meta.url)))));
  assert.equal(plants.some((plant) => plant.id === "olive"), false);
  const unknown = plants.find((plant) => plant.name.he === "מורדניה");
  assert.equal(unknown.image, "");
  assert.equal(unknown.botanical, "");
  assert.equal(unknown.flowering.he, "");
  assert.equal(unknown.care.he, "מומלץ לאמת את שם הצמח.");
});

test("the added plant records remain available alongside the existing catalog", () => {
  for (const name of ["לגרסטרמיה הודית", "שיח אברהם מצוי", "ליריופה"]) {
    assert.ok(plants.some((plant) => plant.name.he === name));
  }
});

test("searches names, botanical names and the supplied descriptive fields", () => {
  assert.deepEqual(getPlants({ query: "אסטילבה" }).map((plant) => plant.name.he), ["אסטילבה"]);
  assert.deepEqual(getPlants({ query: "CITRUS AUSTRALASICA" }).map((plant) => plant.name.he), ["פינגר ליים"]);
  assert.deepEqual(getPlants({ query: "snow maiden" }).map((plant) => plant.name.he), ["בן עוזרר סנו מיידן"]);
  assert.ok(getPlants({ query: "סגול-כחלחל" }).some((plant) => plant.name.he === "וינקה מג'ור"));
});

test("combines type and lighting filters using the supplied conditions", () => {
  assert.deepEqual(getPlants({ selected: ["trees", "sun"], query: "לימון" }).map((plant) => plant.name.he), ["לימון סיני", "לימון ננסי"]);
  assert.deepEqual(getPlants({ selected: ["shrubs", "partial"], query: "ברונפלסיה" }).map((plant) => plant.name.he), ["ברונפלסיה"]);
  assert.deepEqual(getPlants({ selected: ["shrubs", "sun"], query: "ברונפלסיה" }), []);
  assert.deepEqual(getPlants({ selected: ["plants", "shaded"], query: "מורדניה" }).map((plant) => plant.name.he), ["מורדניה"]);
  assert.deepEqual(getPlants({ selected: ["trees", "shade"], query: "תפוז סיני" }), []);
});

test("filters spreading and trailing plants together with lighting", () => {
  assert.deepEqual(getPlants({ selected: ["spreading"], query: "פלקטרנטוס רוי גולד" }).map((plant) => plant.name.he), ["פלקטרנטוס רוי גולד"]);
  assert.deepEqual(getPlants({ selected: ["spreading", "shaded"], query: "וינקה מג'ור" }).map((plant) => plant.name.he), ["וינקה מג'ור"]);
  assert.deepEqual(getPlants({ selected: ["spreading", "shaded"], query: "סיגלית אוסטרלית" }).map((plant) => plant.name.he), ["סיגלית אוסטרלית"]);
});

test("sorts by localized name without changing recommended order", () => {
  const original = plants.map((plant) => plant.id);
  const sorted = getPlants({ sort: "name", language: "he" });
  assert.ok(sorted.every((plant, index) => index === 0 || sorted[index - 1].name.he.localeCompare(plant.name.he, "he") <= 0));
  assert.deepEqual(getPlants().map((plant) => plant.id), original);
});
