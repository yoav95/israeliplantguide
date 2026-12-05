import test from "node:test";
import assert from "node:assert/strict";
import { getPlants, plants } from "./plants.js";
import { getPlantImageUrl, loadCustomPlants, loadPlantCollection, saveCustomPlant, updatePlant } from "./plant-storage.js";

function memoryStorage(initial = null) {
  const values = new Map();
  if (initial !== null) values.set("plant-guide-custom-plants", initial);
  return {
    getItem: (key = "plant-guide-custom-plants") => values.get(key) ?? null,
    setItem: (key, next) => { values.set(key, next); },
  };
}

const plant = {
  id: "custom-oak", name: { he: "אלון", en: "Oak" }, botanical: "Quercus",
  description: { he: "עץ", en: "A tree" }, care: { he: "השקיה", en: "Water" },
  flowering: { he: "אביב", en: "Spring" }, tags: ["trees", "sun"], water: 2, image: "",
};

test("saved cards persist and can be filtered and searched with the collection", () => {
  const storage = memoryStorage();
  saveCustomPlant(plant, storage);
  const collection = [...plants, ...loadCustomPlants(storage)];
  assert.deepEqual(getPlants({ collection, selected: ["trees", "sun"], query: "oak" }).map((item) => item.id), ["custom-oak"]);
  assert.deepEqual(getPlants({ collection, selected: ["trees", "shade"] }), []);
  assert.throws(() => saveCustomPlant(plant, storage), /Duplicate/);
});

test("editing custom and sample plants persists without duplicating or modifying the samples", () => {
  const storage = memoryStorage();
  saveCustomPlant(plant, storage);
  const customEdit = { ...plant, name: { ...plant.name, he: "אלון מעודכן" }, tags: [] };
  updatePlant(customEdit, storage);
  const sample = plants.find((item) => item.name.he === "תפוז סיני");
  const image = "/images/uploads/12345678-1234-1234-1234-123456789abc.png";
  const sampleEdit = { ...sample, name: { ...sample.name, he: "תפוז מעודכן" }, image };
  updatePlant(sampleEdit, storage);
  const collection = loadPlantCollection(storage);
  assert.equal(collection.filter((item) => item.id === sample.id).length, 1);
  assert.equal(collection.find((item) => item.id === sample.id).name.he, "תפוז מעודכן");
  assert.equal(plants.find((item) => item.id === sample.id).name.he, "תפוז סיני");
  assert.equal(collection.find((item) => item.id === plant.id).name.en, "Oak");
  assert.equal(getPlantImageUrl(sampleEdit, 650, 80), image);
  assert.equal(getPlantImageUrl(sample, 650, 80), "");
  assert.throws(() => updatePlant({ ...plant, id: "custom-missing" }, storage), /not found/);
});

test("edits to removed sample plants are retained without hiding the new catalog or user cards", () => {
  const storage = memoryStorage();
  const legacy = { ...plant, id: "olive", image: "photo-1441974231531-c6227db76b6e" };
  storage.setItem("plant-guide-sample-edits", JSON.stringify([legacy]));
  saveCustomPlant(plant, storage);
  const collection = loadPlantCollection(storage);
  assert.equal(collection.length, plants.length + 1);
  assert.equal(collection.some((item) => item.id === "olive"), false);
  assert.equal(collection.some((item) => item.id === "custom-oak"), true);
  updatePlant({ ...plants[0], light: "צל", flowerColor: "", growthType: "" }, storage);
  assert.ok(JSON.parse(storage.getItem("plant-guide-sample-edits")).some((item) => item.id === "olive"));
});

test("invalid or corrupt stored cards cannot be saved over", () => {
  const storage = memoryStorage("not json");
  assert.throws(() => saveCustomPlant(plant, storage));
  assert.equal(storage.getItem(), "not json");
  assert.throws(() => saveCustomPlant({ ...plant, name: { he: "  ", en: "" } }, memoryStorage()), /Invalid/);
  assert.throws(() => saveCustomPlant({ ...plant, image: "javascript:alert(1)" }, memoryStorage()), /Invalid/);
  assert.throws(() => saveCustomPlant({ ...plant, image: "/images/uploads/../../secret.jpg" }, memoryStorage()), /Invalid/);
  assert.throws(() => loadCustomPlants(memoryStorage(JSON.stringify([{ ...plant, tags: ["unknown"] }]))), /Invalid/);
});

test("local uploaded images and existing HTTPS images are both accepted", () => {
  const storage = memoryStorage();
  const local = { ...plant, image: "/images/uploads/12345678-1234-1234-1234-123456789abc.png" };
  const old = { ...plant, id: "custom-old", image: "https://example.com/image.jpg" };
  saveCustomPlant(local, storage);
  saveCustomPlant(old, storage);
  assert.deepEqual(loadCustomPlants(storage), [local, old]);
});

test("a name-only card persists, appears without a type filter, and sorts after known watering levels", () => {
  const storage = memoryStorage();
  const nameOnly = {
    id: "custom-name-only", name: { he: "צמח חדש", en: "" }, botanical: "",
    description: { he: "", en: "" }, care: { he: "", en: "" },
    flowering: { he: "", en: "" }, tags: [], water: null, image: "",
  };
  saveCustomPlant(nameOnly, storage);
  const collection = [...loadCustomPlants(storage), plant];
  assert.deepEqual(getPlants({ collection, query: "צמח חדש" }).map((item) => item.id), ["custom-name-only"]);
  assert.deepEqual(getPlants({ collection, selected: ["trees"] }).map((item) => item.id), ["custom-oak"]);
  assert.deepEqual(getPlants({ collection, sort: "water" }).map((item) => item.id), ["custom-oak", "custom-name-only"]);
});

test("shaded cards can be saved and found independently of bright shade", () => {
  const storage = memoryStorage();
  saveCustomPlant({ ...plant, tags: ["trees", "shaded"] }, storage);
  const collection = loadCustomPlants(storage);
  assert.deepEqual(getPlants({ collection, selected: ["trees", "shaded"], query: "מוצל" }).map((item) => item.id), ["custom-oak"]);
  assert.deepEqual(getPlants({ collection, selected: ["trees", "shade"] }), []);
});
