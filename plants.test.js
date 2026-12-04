import test from "node:test";
import assert from "node:assert/strict";
import { getPlants, plants } from "./plants.js";

test("searches Hebrew, English, botanical names, and keyword phrases", () => {
  assert.deepEqual(getPlants({ query: "לבנדר" }).map((plant) => plant.id), ["lavender"]);
  assert.deepEqual(getPlants({ query: "  LAVANDULA  " }).map((plant) => plant.id), ["lavender"]);
  const results = getPlants({ query: "direct sunlight" });
  assert.ok(results.length > 0);
  assert.ok(results.every((plant) => plant.tags.includes("sun")));
  assert.ok(getPlants({ query: "מרפסת" }).every((plant) => plant.tags.includes("balcony")));
});

test("combines all filters and search rather than matching only one condition", () => {
  const results = getPlants({ selected: ["sun", "balcony", "drought"], query: "ריחני" });
  assert.deepEqual(results.map((plant) => plant.id), ["lavender", "rosemary"]);
  assert.deepEqual(getPlants({ selected: ["indoor", "sun"] }), []);
  assert.deepEqual(getPlants({ query: "<script>unknown</script>" }), []);
});

test("sorts by watering and localized name without changing recommended order", () => {
  const original = plants.map((plant) => plant.id);
  const byWater = getPlants({ sort: "water" });
  assert.ok(byWater.every((plant, index) => index === 0 || byWater[index - 1].water <= plant.water));
  for (const language of ["he", "en"]) {
    const byName = getPlants({ sort: "name", language });
    assert.ok(byName.every((plant, index) => index === 0 || byName[index - 1].name[language].localeCompare(plant.name[language], language) <= 0));
  }
  assert.deepEqual(getPlants().map((plant) => plant.id), original);
});

test("filters plant types together with sunlight and searches localized type names", () => {
  assert.deepEqual(getPlants({ selected: ["shrubs", "sun"] }).map((plant) => plant.id), ["rosemary"]);
  assert.deepEqual(getPlants({ query: "שיחים" }).map((plant) => plant.id), ["rosemary"]);
  assert.deepEqual(getPlants({ query: "shrubs" }).map((plant) => plant.id), ["rosemary"]);
  assert.deepEqual(getPlants({ selected: ["flowers", "partial"] }).map((plant) => plant.id), ["geranium", "jasmine"]);
  assert.deepEqual(getPlants({ selected: ["trees"] }).map((plant) => plant.id), ["olive", "lemon", "carob"]);
  assert.deepEqual(getPlants({ selected: ["plants", "shade"] }).map((plant) => plant.id), ["monstera", "snake-plant", "pothos", "cast-iron-plant"]);
  assert.deepEqual(getPlants({ selected: ["plants", "shaded"] }).map((plant) => plant.id), ["cast-iron-plant"]);
  assert.deepEqual(getPlants({ selected: ["trees", "sun"], query: "לימון" }).map((plant) => plant.id), ["lemon"]);
  assert.deepEqual(getPlants({ selected: ["plants", "sun"] }).map((plant) => plant.id), ["basil"]);
  assert.deepEqual(getPlants({ selected: ["climbers", "sun"] }).map((plant) => plant.id), ["bougainvillea", "jasmine"]);
  assert.deepEqual(getPlants({ selected: ["climbers", "shade"] }).map((plant) => plant.id), ["monstera", "pothos"]);
  assert.deepEqual(getPlants({ selected: ["climbers"], query: "מטפסים jasmine" }).map((plant) => plant.id), ["jasmine"]);
});
