import { plants, tags } from "./plants.js";
import { isFirebaseImage } from "./image-store.js";

const storageKey = "plant-guide-custom-plants";
const editsKey = "plant-guide-sample-edits";
const deletedKey = "plant-guide-deleted-catalog-plants";
export function isRepositoryImagePath(path) {
  return /^\/images\/[A-Za-z0-9._/-]+$/.test(path) &&
    path.slice(1).split("/").every((part) => part && part !== "." && part !== "..");
}

function isValidPlantData(plant, sample = false) {
  if (!plant || typeof plant !== "object" || typeof plant.id !== "string") return false;
  const bilingual = (value) => value && typeof value === "object" &&
    ["he", "en"].every((language) => typeof value[language] === "string");
  if (!["name", "description", "care", "flowering"].every((key) => bilingual(plant[key]))) return false;
  if (!["light", "flowerColor", "growthType"].every((key) => plant[key] === undefined || typeof plant[key] === "string")) return false;
  if (plant.catalogTypeVersion !== undefined && (!Number.isInteger(plant.catalogTypeVersion) || plant.catalogTypeVersion < 0)) return false;
  if (!plant.name.he.trim() || typeof plant.botanical !== "string" || ![null, 1, 2, 3].includes(plant.water)) return false;
  if (!Array.isArray(plant.tags) || !plant.tags.every((tag) => typeof tag === "string" && Object.hasOwn(tags, tag))) return false;
  if (typeof plant.image !== "string") return false;
  if (plant.image && !(sample && /^photo-[a-zA-Z0-9-]+$/.test(plant.image)) &&
      !isRepositoryImagePath(plant.image) && !isFirebaseImage(plant.image)) {
    try {
      if (new URL(plant.image).protocol !== "https:") return false;
    } catch {
      return false;
    }
  }
  return true;
}

export function isValidPlant(plant) {
  return isValidPlantData(plant) && plant.id.startsWith("custom-");
}

export function getPlantImageUrl(plant, width, quality) {
  if (isFirebaseImage(plant.image)) return "";
  if (!plant.image || plant.image.startsWith("/") || /^https:/i.test(plant.image)) return plant.image;
  return `https://images.unsplash.com/${plant.image}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

export function loadCustomPlants(storage = localStorage) {
  const data = storage.getItem(storageKey);
  if (data === null) return [];
  const result = JSON.parse(data);
  if (!Array.isArray(result) || !result.every(isValidPlant) || new Set(result.map((plant) => plant.id)).size !== result.length) {
    throw new Error("Invalid saved plant data");
  }
  return result;
}

export function saveCustomPlant(plant, storage = localStorage) {
  if (!isValidPlant(plant)) throw new Error("Invalid plant");
  const saved = loadCustomPlants(storage);
  if (saved.some((item) => item.id === plant.id)) throw new Error("Duplicate plant ID");
  storage.setItem(storageKey, JSON.stringify([...saved, plant]));
}

export function loadSampleEdits(storage = localStorage) {
  const data = storage.getItem(editsKey);
  if (data === null) return [];
  const result = JSON.parse(data);
  if (!Array.isArray(result) ||
      !result.every((plant) => isValidPlantData(plant, true)) ||
      new Set(result.map((plant) => plant.id)).size !== result.length) {
    throw new Error("Invalid saved plant edits");
  }
  return result;
}

function loadDeletedPlants(storage) {
  const data = storage.getItem(deletedKey);
  if (data === null) return [];
  const result = JSON.parse(data);
  if (!Array.isArray(result) || !result.every((id) => typeof id === "string" && id.length > 0) ||
      new Set(result).size !== result.length) {
    throw new Error("Invalid deleted plant data");
  }
  return result;
}

export function loadPlantCollection(storage = localStorage) {
  const custom = loadCustomPlants(storage);
  const edits = new Map([...custom, ...loadSampleEdits(storage)].map((plant) => [plant.id, plant]));
  const deleted = new Set(loadDeletedPlants(storage));
  return [...plants.filter((plant) => !deleted.has(plant.id)).map((plant) => {
    const edited = edits.get(plant.id);
    if (!edited) return plant;
    if ((edited.catalogTypeVersion ?? 0) < 1 && plant.tags.includes("spreading") && !edited.tags.includes("spreading")) {
      return { ...edited, tags: [...edited.tags, "spreading"] };
    }
    return edited;
  }), ...custom.filter((plant) => !plants.some((published) => published.id === plant.id))];
}

export function exportPlantCollection(storage = localStorage) {
  const collection = loadPlantCollection(storage);
  if (collection.some((plant) => plant.image && !isRepositoryImagePath(plant.image) && !isFirebaseImage(plant.image))) {
    throw new Error("Export requires repository-local or Firebase images");
  }
  return `${JSON.stringify(collection.map(({ catalogTypeVersion, ...plant }) => plant), null, 2)}\n`;
}

export function updatePlant(plant, storage = localStorage) {
  if (plants.some((sample) => sample.id === plant.id)) {
    if (!isValidPlantData(plant, true)) throw new Error("Invalid plant");
    if (loadDeletedPlants(storage).includes(plant.id)) throw new Error("Plant not found");
    const edits = loadSampleEdits(storage);
    const index = edits.findIndex((item) => item.id === plant.id);
    const updated = { ...plant, catalogTypeVersion: 1 };
    if (index === -1) edits.push(updated);
    else edits[index] = updated;
    storage.setItem(editsKey, JSON.stringify(edits));
    return;
  }
  if (!isValidPlant(plant)) throw new Error("Invalid plant");
  const saved = loadCustomPlants(storage);
  const index = saved.findIndex((item) => item.id === plant.id);
  if (index === -1) throw new Error("Plant not found");
  saved[index] = plant;
  storage.setItem(storageKey, JSON.stringify(saved));
}

export function deletePlant(id, storage = localStorage) {
  if (!loadPlantCollection(storage).some((plant) => plant.id === id)) throw new Error("Plant not found");
  if (plants.some((plant) => plant.id === id)) {
    storage.setItem(deletedKey, JSON.stringify([...loadDeletedPlants(storage), id]));
  } else {
    const saved = loadCustomPlants(storage);
    storage.setItem(storageKey, JSON.stringify(saved.filter((plant) => plant.id !== id)));
  }
}
