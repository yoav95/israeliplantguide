import { filterGroups, tags, loadCatalog } from "./plants.js";
import { getPlantImageUrl, isRepositoryImagePath, loadPlantCollection, saveCustomPlant, updatePlant } from "./plant-storage.js";
import { isLocalDevelopment } from "./auth.js";
import { setupAuthControls } from "./auth-ui.js";

const form = document.querySelector("#plant-form");
const tagFields = document.querySelector("#tag-fields");
const typeKeys = filterGroups[0].keys;
const lightKeys = filterGroups[1].keys;
const traitKeys = Object.keys(tags).filter((key) => !typeKeys.includes(key) && !lightKeys.includes(key));

tagFields.innerHTML = [["סוג צמח", typeKeys], ["תנאי אור", lightKeys], ["תכונות נוספות", traitKeys]].map(([heading, keys]) =>
  `<fieldset class="editor-tags"><legend>${heading}</legend><div>${keys.map((key) =>
    `<label><input type="checkbox" name="tags" value="${key}"><span>${tags[key].he}</span></label>`
  ).join("")}</div></fieldset>`
).join("");

function showMessage(message, error = false) {
  const element = document.querySelector("#form-message");
  element.hidden = false;
  element.classList.toggle("error", error);
  element.textContent = message;
}

let editing = null;
const editId = new URLSearchParams(location.search).get("edit");
let authState = { canEdit: isLocalDevelopment() };
let repositoryReady = false;
const localUploads = isLocalDevelopment();
form.elements.image.closest("label").hidden = !localUploads;
document.querySelector("#repository-image-field").hidden = localUploads;

function updateFormAvailability() {
  const enabled = authState.canEdit && repositoryReady;
  form.querySelectorAll("input, textarea, select, button").forEach((control) => {
    control.disabled = !enabled;
  });
}

function showCurrentImage(plant) {
  const current = document.querySelector("#current-image");
  const preview = document.querySelector("#image-preview");
  const previewError = document.querySelector("#image-preview-error");
  current.hidden = !plant.image;
  preview.hidden = false;
  previewError.hidden = true;
  form.elements.removeImage.checked = false;
  form.elements.imagePath.value = plant.image.startsWith("/images/") ? plant.image : "";
  if (plant.image) preview.src = getPlantImageUrl(plant, 240, 80);
  else preview.removeAttribute("src");
}

document.querySelector("#image-preview").addEventListener("error", () => {
  document.querySelector("#image-preview").hidden = true;
  document.querySelector("#image-preview-error").hidden = false;
});

function populateEditor(plant) {
  if (editId === null) return;
  if (!plant) throw new Error("Plant not found");
  editing = plant;
  document.title = "עריכת כרטיס | מדריך צמחים";
  document.querySelector("#editor-title").textContent = "עריכת כרטיס צמח";
  document.querySelector("#editor-intro").textContent = "עדכנו את פרטי הצמח. רק שם הצמח הוא שדה חובה.";
  document.querySelector('button[type="submit"]').textContent = "שמירת השינויים";
  form.elements.nameHe.value = editing.name.he;
  form.elements.botanical.value = editing.botanical;
  form.elements.descriptionHe.value = editing.description.he;
  form.elements.growthType.value = editing.growthType || "";
  form.elements.light.value = editing.light || "";
  form.elements.floweringHe.value = editing.flowering.he;
  form.elements.flowerColor.value = editing.flowerColor || "";
  form.elements.careHe.value = editing.care.he;
  form.elements.water.value = editing.water === null ? "" : String(editing.water);
  tagFields.querySelectorAll("input").forEach((input) => { input.checked = editing.tags.includes(input.value); });
  showCurrentImage(editing);
}

setupAuthControls("auth-button", "auth-status", (state) => {
  authState = state;
  updateFormAvailability();
});

async function loadEditor() {
  try {
    await loadCatalog();
    populateEditor(loadPlantCollection().find((plant) => plant.id === editId));
    repositoryReady = true;
  } catch (error) {
    console.error("Unable to load plant editor:", error);
    repositoryReady = false;
    showMessage(editId === null
      ? "לא ניתן לטעון את מאגר הצמחים. נסו לרענן את הדף."
      : "לא ניתן לטעון את הכרטיס לעריכה. בדקו שהוא קיים ושנתוני המאגר נגישים.", true);
  }
  updateFormAvailability();
}

updateFormAvailability();
loadEditor();

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!authState.canEdit || !repositoryReady || (editId !== null && !editing)) return;
  const data = new FormData(form);
  const value = (key) => String(data.get(key) || "").trim();
  if (!value("nameHe")) {
    showMessage("יש להזין את שם הצמח.", true);
    return;
  }
  if (!localUploads && value("imagePath") && !isRepositoryImagePath(value("imagePath"))) {
    showMessage("יש להזין נתיב תמונה תקין בתוך תיקיית images במאגר, למשל /images/my-plant.jpg.", true);
    return;
  }
  const image = form.elements.image.files[0];
  if (image && image.size > 5 * 1024 * 1024) {
    showMessage("התמונה גדולה מדי. בחרו קובץ בגודל של עד 5MB.", true);
    return;
  }
  const plant = {
    ...editing,
    id: editing ? editing.id : `custom-${crypto.randomUUID()}`,
    name: { he: value("nameHe"), en: editing ? editing.name.en : "" },
    botanical: value("botanical"),
    description: { he: value("descriptionHe"), en: editing ? editing.description.en : "" },
    growthType: value("growthType"),
    light: value("light"),
    flowering: { he: value("floweringHe"), en: editing ? editing.flowering.en : "" },
    flowerColor: value("flowerColor"),
    care: { he: value("careHe"), en: editing ? editing.care.en : "" },
    tags: data.getAll("tags"),
    water: value("water") ? Number(value("water")) : null,
    image: form.elements.removeImage.checked ? "" : localUploads ? (editing?.image || "") : value("imagePath"),
  };
  const submit = form.querySelector('button[type="submit"]');
  submit.disabled = true;
  let uploadedPath = "";
  let failureMessage = "לא ניתן לשמור את הכרטיס. בדקו את נתוני הדפדפן ואת נתיב התמונה במאגר.";
  try {
    if (image && localUploads) {
      failureMessage = "לא ניתן להעלות את התמונה. ודאו שהשרת המקומי פועל ונסו שוב.";
      const response = await fetch("/api/images", {
        method: "POST",
        headers: { "Content-Type": "application/octet-stream" },
        body: image,
      });
      if (!response.ok) {
        if (response.status === 413) failureMessage = "התמונה גדולה מדי. בחרו קובץ בגודל של עד 5MB.";
        if (response.status === 415) failureMessage = "סוג התמונה אינו נתמך. בחרו קובץ JPG, PNG, GIF או WebP.";
        throw new Error(`Image upload failed: ${response.status}`);
      }
      const result = await response.json();
      uploadedPath = result.path;
      plant.image = uploadedPath;
    }
    failureMessage = "לא ניתן לשמור את הכרטיס בדפדפן. בדקו את הרשאות האחסון ואת נתיב התמונה ונסו שוב.";
    if (editing) {
      updatePlant(plant);
      uploadedPath = "";
      editing = plant;
      form.elements.image.value = "";
      showCurrentImage(plant);
      showMessage("השינויים נשמרו כטיוטה בדפדפן! חזרו למדריך וייצאו את האוסף לפרסום.");
    } else {
      saveCustomPlant(plant);
      uploadedPath = "";
      form.reset();
      showMessage("הכרטיס נשמר כטיוטה בדפדפן! חזרו למדריך וייצאו את האוסף לפרסום.");
    }
  } catch (error) {
    console.error("Unable to save plant:", error);
    let message = failureMessage;
    if (uploadedPath) {
      try {
        const cleanup = await fetch(uploadedPath, { method: "DELETE" });
        if (!cleanup.ok) throw new Error(`Image cleanup failed: ${cleanup.status}`);
      } catch (cleanupError) {
        console.error("Unable to remove uploaded image:", cleanupError);
        message += ` התמונה נשארה בשרת: ${uploadedPath}`;
      }
    }
    showMessage(message, true);
  } finally {
    submit.disabled = !authState.canEdit || !repositoryReady;
  }
});
