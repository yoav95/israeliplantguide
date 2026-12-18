import { plants, tags, filterGroups, getPlants, loadCatalog } from "./plants.js";
import { deletePlant, exportPlantCollection, getPlantImageUrl, loadPlantCollection } from "./plant-storage.js";
import { isFirebaseImage, loadFirebaseImageUrl } from "./image-store.js";
import { setupAuthControls } from "./auth-ui.js";

const translations = {
    storageError: "לא ניתן לקרוא את הכרטיסים השמורים בדפדפן. בדקו את נתוני האתר או את הרשאות האחסון.",
    catalogNote: "כל פינה קצת שונה. ההמלצות הן נקודת התחלה — התאימו את הטיפול לעונה ולתנאים אצלכם.",
    results: (count) => `${count} צמחים`, filteredResults: (count) => `${count} תוצאות`,
    details: "פרטים", care: "הערות והוראות טיפול", water: "השקיה", waterLevels: ["מועטה", "בינונית", "תכופה"],
    flowering: "עונת פריחה", floweringNote: "תקופות משוערות בישראל; משתנות לפי זן, אזור ותנאי גידול.",
    remove: "הסרת מסנן",
    imageUnavailable: "תמונת הצמח אינה זמינה", sampleImage: "תמונה להמחשה", allFilters: "כל המסננים שנבחרו חייבים להתאים.",
};

const iconPaths = {
  tree: '<path d="m12 2-6 8h3l-5 7h6v5h4v-5h6l-5-7h3Z"/>',
  hedge: '<path d="M3 17V9a3 3 0 0 1 5-2 4 4 0 0 1 8 0 3 3 0 0 1 5 2v8ZM3 13h18M7 17v5m10-5v5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  partial: '<path d="M12 4a8 8 0 1 0 0 16Z"/><path d="M12 2v20m4-16h2m-2 6h4m-4 6h2"/>',
  shade: '<path d="M19 15A8 8 0 0 1 9 5a8 8 0 1 0 10 10Z"/>',
  pot: '<path d="M5 12h14l-2 9H7Zm7 0V5m0 4c-5 0-6-3-6-5 4 0 6 2 6 5Zm0-3c0-3 2-4 5-4 0 3-2 5-5 5"/>',
  leaf: '<path d="M19 3C8 2 3 7 5 14s16 7 14-11ZM5 20 15 9"/>',
  home: '<path d="m3 11 9-8 9 8M5 10v11h14V10m-9 11v-7h4v7"/>',
  water: '<path d="M12 3C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-12Z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
  flower: '<circle cx="12" cy="10" r="2"/><path d="M10 8c-5-7 9-7 4 0 8-3 8 9 1 5 2 8-10 8-6 0-8 3-8-9 1-5Zm2 9v5m0-2 5-3"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;
const language = "he";
let collection = plants;
let storageFailed = false;
let catalogReady = false;
let catalogError = "";
let authState = { canEdit: false };
function refreshCollection() {
  try {
    collection = authState.canEdit ? loadPlantCollection() : plants;
    storageFailed = false;
  } catch (error) {
    console.error("Unable to load saved plants:", error);
    collection = plants;
    storageFailed = true;
  }
}
refreshCollection();
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const imageAlt = (plant) => `${plant.name[language]}${plant.image.startsWith("photo-") ? ` — ${t("sampleImage")}` : ""}`;
const editUrl = (plant) => `create.html?edit=${encodeURIComponent(plant.id)}`;
const imageMarkup = (plant, width, quality, loading = "") => {
  const stored = isFirebaseImage(plant.image);
  const url = getPlantImageUrl(plant, width, quality);
  const position = plant.image.startsWith("photo-") ? (plants.find((sample) => sample.id === plant.id)?.position || "center") : "center";
  return `<img ${stored ? `data-firebase-image="${escapeHtml(plant.image)}"` : url ? `src="${escapeHtml(url)}"` : "hidden"} alt="${escapeHtml(imageAlt(plant))}" ${loading} style="object-position:${position}"><span class="image-fallback" ${url || stored ? "hidden" : ""}>${icon("leaf")}<span>${t("imageUnavailable")}</span></span>`;
};
const extraDetail = (label, value) => value ? `<p class="plant-extra"><strong>${label}:</strong> ${escapeHtml(value)}</p>` : "";
let selected = new Set();
let selectedType = null;
let activePlant = null;
const search = document.querySelector("#search");
const dialog = document.querySelector("#plant-dialog");
const t = (key) => translations[key];

function renderFilters() {
  document.querySelector("#filter-groups").innerHTML = filterGroups.map((group) => `
    <fieldset class="${group.input === "radio" ? "type-filters" : "lighting-filters"}" ${group.input === "checkbox" && !selectedType ? "hidden" : ""}><legend>${group.title[language]}</legend><div class="filter-options">${group.keys.map((key) => `
      <label class="filter-option"><span class="filter-select"><input type="${group.input}" name="${group.input === "radio" ? "plant-type" : key}" value="${key}" aria-label="${tags[key][language]}" ${(group.input === "radio" ? selectedType === key : selected.has(key)) ? "checked" : ""}></span>
      <span class="filter-label">${icon(tags[key].icon)}<span>${tags[key][language]}</span></span></label>`).join("")}</div></fieldset>`).join("") +
    `<div class="filter-description" id="filter-description" aria-live="polite" hidden></div><p class="match-note">${t("allFilters")}</p>`;
  renderExplanation();
}

function renderExplanation() {
  const description = document.querySelector("#filter-description");
  const keys = selectedType ? [selectedType, ...selected] : [];
  description.hidden = keys.length === 0;
  description.innerHTML = keys.length ? `<ul>${keys.map((key) => `<li>${icon(tags[key].icon)}<div><strong>${tags[key][language]}</strong><span>${tags[key].description[language]}</span></div></li>`).join("")}</ul>` : "";
}

function renderPlants() {
  renderExplanation();
  document.querySelector(".lighting-filters").hidden = !selectedType;
  const results = getPlants({ query: search.value, selected: selectedType ? [selectedType, ...selected] : [], language, collection });
  document.querySelector("#results-count").textContent = catalogReady
    ? t(selected.size || search.value.trim() ? "filteredResults" : "results")(results.length)
    : catalogError ? "טעינת הצמחים נכשלה" : "טוען צמחים...";
  document.querySelector("#active-filters").innerHTML = [...selected].map((key) => `<button class="active-chip" type="button" data-remove="${key}" aria-label="${t("remove")}: ${tags[key][language]}">${tags[key][language]} <span aria-hidden="true">×</span></button>`).join("");
  const canEdit = authState.canEdit && catalogReady;
  document.querySelector("#plant-grid").innerHTML = results.map((plant) => `
    <article class="plant-card">
      <button class="plant-image-button" type="button" data-plant="${escapeHtml(plant.id)}" aria-label="${t("details")}: ${escapeHtml(plant.name[language])}">
        ${imageMarkup(plant, 650, 80, 'loading="lazy"')}
        <span class="image-open" aria-hidden="true">↗</span>
      </button>
      <div class="card-content">${plant.botanical ? `<p class="botanical" lang="la" dir="ltr">${escapeHtml(plant.botanical)}</p>` : ""}<h3><button type="button" data-plant="${escapeHtml(plant.id)}">${escapeHtml(plant.name[language])}</button></h3>
      ${plant.tags.length ? `<div class="plant-tags">${plant.tags.slice(0, 3).map((tag) => `<span>${icon(tags[tag].icon)}${tags[tag][language]}</span>`).join("")}</div>` : ""}
      ${plant.flowering[language] ? `<p class="flowering-period">${icon("flower")}<span><strong>${t("flowering")}</strong>${escapeHtml(plant.flowering[language])}</span></p>` : ""}
      <div class="card-bottom">${plant.water !== null ? `<span class="water-label">${icon("water")}${t("waterLevels")[plant.water - 1]}</span>` : ""}<div class="card-actions">${canEdit ? `<a class="edit-button" href="${editUrl(plant)}" aria-label="עריכת ${escapeHtml(plant.name[language])}">עריכה</a><button class="delete-button" type="button" data-delete="${escapeHtml(plant.id)}" aria-label="מחיקת ${escapeHtml(plant.name[language])}">מחיקה</button>` : ""}<button type="button" class="details-button" data-plant="${escapeHtml(plant.id)}">${t("details")}<span class="direction-arrow" aria-hidden="true">←</span></button></div></div></div>
    </article>`).join("");
  document.querySelector("#empty-state").hidden = !catalogReady || results.length !== 0;
  attachImageFallbacks();
}

const storedImageObserver = new IntersectionObserver((entries) => {
  entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
    storedImageObserver.unobserve(target);
    loadFirebaseImageUrl(target.dataset.firebaseImage).then((url) => { target.src = url; }, (error) => {
      console.error("Unable to load stored image:", error);
      target.dispatchEvent(new Event("error"));
    });
  });
}, { rootMargin: "300px" });

function attachImageFallbacks() {
  storedImageObserver.disconnect();
  document.querySelectorAll(".plant-image-button img, .dialog-image img").forEach((image) => {
    const showFallback = () => {
      image.hidden = true;
      image.nextElementSibling.hidden = false;
    };
    image.addEventListener("error", showFallback, { once: true });
    if (image.dataset.firebaseImage && !image.src) storedImageObserver.observe(image);
    else if (image.complete && !image.naturalWidth) showFallback();
  });
}

function renderDialog(plant) {
  const canEdit = authState.canEdit && catalogReady;
  document.querySelector("#dialog-content").innerHTML = `
    <div class="dialog-image">${imageMarkup(plant, 900, 85)}</div>
    <div class="dialog-copy">${plant.botanical ? `<p class="botanical" lang="la" dir="ltr">${escapeHtml(plant.botanical)}</p>` : ""}<h2 id="dialog-title">${escapeHtml(plant.name[language])}</h2>${plant.description[language] ? `<p>${escapeHtml(plant.description[language])}</p>` : ""}${plant.tags.length ? `<div class="plant-tags">${plant.tags.map((tag) => `<span>${icon(tags[tag].icon)}${tags[tag][language]}</span>`).join("")}</div>` : ""}${extraDetail("צורת צמיחה", plant.growthType)}${extraDetail("תנאי אור", plant.light)}${plant.flowering[language] ? `<p class="flowering-period">${icon("flower")}<span><strong>${t("flowering")}</strong>${escapeHtml(plant.flowering[language])}</span></p><small>${t("floweringNote")}</small>` : ""}${extraDetail("צבע פריחה", plant.flowerColor)}${plant.care[language] ? `<h3>${t("care")}</h3><p>${escapeHtml(plant.care[language])}</p>` : ""}${plant.water !== null ? `<p class="dialog-water">${icon("water")}${t("water")}: ${t("waterLevels")[plant.water - 1]}</p>` : ""}${canEdit ? `<div class="dialog-actions"><a class="edit-button dialog-edit" href="${editUrl(plant)}">עריכת הכרטיס</a><button type="button" class="delete-button" data-delete="${escapeHtml(plant.id)}">מחיקת הכרטיס</button></div><p id="delete-error" class="form-message error" role="alert" hidden></p>` : ""}<small>${t("catalogNote")}</small></div>`;
  attachImageFallbacks();
}

function render() {
  const errorMessage = catalogError || (storageFailed ? t("storageError") : "");
  document.querySelector("#create-link").hidden = !authState.canEdit || !catalogReady;
  document.querySelector("#export-button").hidden = !authState.canEdit || !catalogReady;
  document.querySelector("#storage-error").hidden = !errorMessage;
  document.querySelector("#storage-error").textContent = errorMessage;
  renderFilters();
  renderPlants();
  if (activePlant) renderDialog(activePlant);
}

function reset() {
  selected.clear();
  selectedType = null;
  search.value = "";
  renderFilters();
  renderPlants();
}

search.addEventListener("input", renderPlants);
document.querySelector("#filter-groups").addEventListener("change", (event) => {
  if (!(event.target instanceof HTMLInputElement)) return;
  if (event.target.type === "radio") {
    selectedType = event.target.value;
    selected.clear();
    renderFilters();
    renderPlants();
    document.querySelector(`input[name="plant-type"][value="${selectedType}"]`).focus();
    return;
  }
  if (event.target.checked) selected.add(event.target.value);
  else selected.delete(event.target.value);
  renderPlants();
});
document.querySelector("#active-filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  selected.delete(button.dataset.remove);
  renderFilters();
  renderPlants();
  const nextButton = document.querySelector("#active-filters button");
  (nextButton || document.querySelector("#clear-filters")).focus();
});
document.querySelector("#clear-filters").addEventListener("click", reset);
document.querySelector("#reset-search").addEventListener("click", () => { reset(); search.focus(); });
async function handleDelete(button) {
  if (!authState.canEdit || !catalogReady) return;
  const plant = collection.find((item) => item.id === button.dataset.delete);
  if (!plant) return;
  const confirmation = `למחוק את ${plant.name[language]} מהטיוטה בדפדפן הזה? לפרסום המחיקה יש לייצא את האוסף ולעדכן את המאגר. קובצי תמונה יישארו באחסון.`;
  if (!window.confirm(confirmation)) return;
  try {
    deletePlant(plant.id);
    activePlant = null;
    if (dialog.open) dialog.close();
    refreshCollection();
    render();
    search.focus();
  } catch (error) {
    console.error("Unable to delete plant:", error);
    const message = dialog.open ? document.querySelector("#delete-error") : document.querySelector("#storage-error");
    message.textContent = "לא ניתן למחוק את הכרטיס. בדקו את נתוני האתר או את הרשאות האחסון ונסו שוב.";
    message.hidden = false;
  }
}
document.querySelector("#plant-grid").addEventListener("click", (event) => {
  const deleteButton = event.target.closest("[data-delete]");
  if (deleteButton) {
    handleDelete(deleteButton);
    return;
  }
  const button = event.target.closest("[data-plant]");
  if (!button) return;
  activePlant = collection.find((plant) => plant.id === button.dataset.plant);
  renderDialog(activePlant);
  dialog.showModal();
});
document.querySelector("#close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  const deleteButton = event.target.closest("[data-delete]");
  if (deleteButton) {
    handleDelete(deleteButton);
    return;
  }
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
dialog.addEventListener("close", () => { activePlant = null; });
window.addEventListener("pageshow", (event) => {
  if (!event.persisted) return;
  refreshCollection();
  render();
});

setupAuthControls("auth-button", "auth-status", (state) => {
  authState = state;
  document.querySelector("#publish-note").hidden = !state.canEdit;
  refreshCollection();
  render();
});

document.querySelector("#export-button").addEventListener("click", () => {
  if (!authState.canEdit || !catalogReady) return;
  try {
    const url = URL.createObjectURL(new Blob([exportPlantCollection()], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "plants.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (error) {
    console.error("Unable to export plant collection:", error);
    const message = document.querySelector("#storage-error");
    message.textContent = "לא ניתן לייצא את האוסף. בדקו את נתוני הדפדפן וודאו שכל התמונות הועלו דרך העורך או נמצאות בתיקיית images במאגר.";
    message.hidden = false;
  }
});
render();

async function initializeCatalog() {
  try {
    await loadCatalog();
    catalogReady = true;
    refreshCollection();
    render();
  } catch (error) {
    console.error("Unable to load plant catalog:", error);
    catalogError = "לא ניתן לטעון את הצמחים. בדקו את החיבור לאינטרנט ונסו לרענן את הדף.";
    render();
  }
}

initializeCatalog();
