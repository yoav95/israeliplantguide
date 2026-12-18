import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { getPlants, plants, setPlants } from "./plants.js";
import { deletePlant, exportPlantCollection, getPlantImageUrl, loadCustomPlants, loadPlantCollection, saveCustomPlant, updatePlant } from "./plant-storage.js";

setPlants(JSON.parse(readFileSync(new URL("./plants.json", import.meta.url), "utf8")));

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

test("manual export includes additions, edits and deletions with repository image paths", () => {
  const storage = memoryStorage();
  saveCustomPlant({ ...plant, image: "/images/oak.jpg" }, storage);
  updatePlant({ ...plants[0], name: { he: "Updated", en: "" } }, storage);
  deletePlant(plants[1].id, storage);
  const exported = JSON.parse(exportPlantCollection(storage));
  assert.equal(exported.find((item) => item.id === plants[0].id).name.he, "Updated");
  assert.equal(exported.some((item) => item.id === plants[1].id), false);
  assert.equal(exported.find((item) => item.id === plant.id).image, "/images/oak.jpg");
  assert.ok(exported.every((item) => !Object.hasOwn(item, "catalogTypeVersion")));
  updatePlant({ ...plant, image: "https://example.com/oak.jpg" }, storage);
  assert.throws(() => exportPlantCollection(storage), /repository-local/);
  for (const image of ["/images/../secret.jpg", "/images/..", "/images/./oak.jpg", "/images//oak.jpg", "/images\\oak.jpg", "/images/oak.jpg?token=x"]) {
    assert.throws(() => saveCustomPlant({ ...plant, image }, memoryStorage()), /Invalid/);
  }
});

test("Firebase images can be saved and exported while malformed references are rejected", () => {
  const storage = memoryStorage();
  const image = "firebase-image:12345678-1234-1234-1234-123456789abc";
  saveCustomPlant({ ...plant, image }, storage);
  assert.equal(JSON.parse(exportPlantCollection(storage)).find((item) => item.id === plant.id).image, image);
  assert.equal(getPlantImageUrl({ ...plant, image }, 650, 80), "");
  for (const invalid of ["firebase-image:", "firebase-image:../plants/x", `${image}?x`]) {
    assert.throws(() => saveCustomPlant({ ...plant, image: invalid }, memoryStorage()), /Invalid/);
  }
});

test("publishing a custom draft does not duplicate it and later edits and deletions persist", () => {
  const original = plants;
  const storage = memoryStorage();
  saveCustomPlant(plant, storage);
  try {
    setPlants([...plants, plant]);
    assert.equal(loadPlantCollection(storage).filter((item) => item.id === plant.id).length, 1);
    updatePlant({ ...plant, name: { he: "Updated", en: "" } }, storage);
    assert.equal(loadPlantCollection(storage).find((item) => item.id === plant.id).name.he, "Updated");
    deletePlant(plant.id, storage);
    assert.equal(JSON.parse(exportPlantCollection(storage)).some((item) => item.id === plant.id), false);
    assert.throws(() => updatePlant(plant, storage), /not found/);
  } finally {
    setPlants(original);
  }
});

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
  assert.equal(getPlantImageUrl(sample, 650, 80), sample.image);
  assert.throws(() => updatePlant({ ...plant, id: "custom-missing" }, storage), /not found/);
});

test("deleting a custom plant preserves other cards and rejects stale edits", () => {
  const storage = memoryStorage();
  const other = { ...plant, id: "custom-other" };
  saveCustomPlant(plant, storage);
  saveCustomPlant(other, storage);
  deletePlant(plant.id, storage);
  assert.deepEqual(loadCustomPlants(storage), [other]);
  assert.equal(loadPlantCollection(storage).some((item) => item.id === plant.id), false);
  assert.throws(() => updatePlant(plant, storage), /not found/);
  assert.throws(() => deletePlant(plant.id, storage), /not found/);
});

test("deleting a catalog plant survives reload, preserves edits, and rejects stale edits", () => {
  const storage = memoryStorage();
  const sample = plants[0];
  const edited = { ...sample, name: { ...sample.name, he: "ערוך" } };
  updatePlant(edited, storage);
  const savedEdits = storage.getItem("plant-guide-sample-edits");
  deletePlant(sample.id, storage);
  assert.equal(loadPlantCollection(storage).some((item) => item.id === sample.id), false);
  assert.equal(loadPlantCollection(storage).length, plants.length - 1);
  assert.equal(storage.getItem("plant-guide-sample-edits"), savedEdits);
  assert.ok(plants.some((item) => item.id === sample.id));
  assert.throws(() => updatePlant(edited, storage), /not found/);
  assert.throws(() => deletePlant(sample.id, storage), /not found/);
  assert.equal(storage.getItem("plant-guide-sample-edits"), savedEdits);
});

test("failed deletion and corrupt tombstones do not overwrite saved data", () => {
  const storage = memoryStorage();
  saveCustomPlant(plant, storage);
  const saved = storage.getItem();
  const failingStorage = { ...storage, setItem: () => { throw new Error("Storage unavailable"); } };
  assert.throws(() => deletePlant(plant.id, failingStorage), /Storage unavailable/);
  assert.throws(() => deletePlant(plants[0].id, failingStorage), /Storage unavailable/);
  assert.equal(storage.getItem(), saved);
  assert.equal(storage.getItem("plant-guide-deleted-catalog-plants"), null);
  storage.setItem("plant-guide-deleted-catalog-plants", JSON.stringify(["duplicate", "duplicate"]));
  assert.throws(() => deletePlant(plant.id, storage), /Invalid deleted plant data/);
  assert.throws(() => updatePlant(plants[0], storage), /Invalid deleted plant data/);
  assert.equal(storage.getItem(), saved);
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

test("older catalog edits gain the new type while later edits can remove it", () => {
  const storage = memoryStorage();
  const sample = plants.find((item) => item.name.he === "וינקה מג'ור");
  const oldEdit = { ...sample, tags: sample.tags.filter((tag) => tag !== "spreading"), image: "https://example.com/photo.jpg" };
  storage.setItem("plant-guide-sample-edits", JSON.stringify([oldEdit]));
  const migrated = loadPlantCollection(storage).find((item) => item.id === sample.id);
  assert.ok(migrated.tags.includes("spreading"));
  assert.equal(migrated.image, oldEdit.image);
  updatePlant({ ...migrated, tags: migrated.tags.filter((tag) => tag !== "spreading") }, storage);
  const updated = loadPlantCollection(storage).find((item) => item.id === sample.id);
  assert.equal(updated.tags.includes("spreading"), false);
  assert.equal(updated.image, oldEdit.image);
});

test("custom cards can be assigned the spreading and trailing type", () => {
  const storage = memoryStorage();
  saveCustomPlant({ ...plant, tags: ["spreading", "shaded"] }, storage);
  assert.deepEqual(getPlants({ collection: loadCustomPlants(storage), selected: ["spreading", "shaded"] }).map((item) => item.id), ["custom-oak"]);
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
