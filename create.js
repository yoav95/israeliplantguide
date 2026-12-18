import { filterGroups, tags, loadCatalog } from "./plants.js";
import { getPlantImageUrl, isRepositoryImagePath, loadPlantCollection, saveCustomPlant, updatePlant } from "./plant-storage.js";
import { deleteFirebaseImage, downloadImage, isFirebaseImage, loadFirebaseImageUrl, prepareImage, uploadFirebaseImage } from "./image-store.js";
import { getIdToken, isLocalDevelopment } from "./auth.js";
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
let saving = false;
const localUploads = isLocalDevelopment();

function updateFormAvailability() {
  const enabled = authState.canEdit && repositoryReady && !saving;
  form.querySelectorAll("input, textarea, select, button").forEach((control) => {
    control.disabled = !enabled;
  });
}

const imageMessages = {
  "invalid-url": "יש להזין קישור מלא לתמונה שמתחיל ב-https://.",
  "download-failed": "לא ניתן להוריד את התמונה מהקישור. ייתכן שהאתר חוסם העתקה. שמרו את התמונה במכשיר והעלו אותה כקובץ.",
  "too-large": "התמונה גדולה מדי. בחרו תמונה בגודל של עד 20MB.",
  unsupported: "הקובץ אינו תמונה נתמכת. בחרו JPG, PNG, GIF או WebP; בקישור, ודאו שהוא מוביל לתמונה עצמה ולא לדף.",
};
const imageStatus = document.querySelector("#image-status");
const defaultImageStatus = imageStatus.textContent;
const preview = document.querySelector("#image-preview");
const previewError = document.querySelector("#image-preview-error");
let previewId = 0;
// The image chosen to replace the current one: a promise of { path } or { blob }.
let selectedImage = null;

function showImageStatus(message = defaultImageStatus, error = false) {
  imageStatus.textContent = message;
  imageStatus.classList.toggle("error", error);
}

function showPreview(src, isNew) {
  if (preview.src.startsWith("blob:") && preview.dataset.temporary) URL.revokeObjectURL(preview.src);
  delete preview.dataset.temporary;
  document.querySelector("#current-image").hidden = !src;
  document.querySelector("#image-caption").textContent = isNew ? "התמונה החדשה" : "התמונה הנוכחית";
  document.querySelector("#remove-image-field").hidden = isNew;
  document.querySelector("#cancel-image").hidden = !isNew;
  preview.hidden = false;
  previewError.hidden = true;
  if (src) preview.src = src;
  else preview.removeAttribute("src");
}

function showPreviewError() {
  preview.hidden = true;
  previewError.hidden = false;
}
preview.addEventListener("error", showPreviewError);

async function showCurrentImage() {
  const id = ++previewId;
  selectedImage = null;
  form.elements.image.value = "";
  form.elements.imageUrl.value = "";
  form.elements.removeImage.checked = false;
  showImageStatus();
  const plant = editing || { image: "" };
  if (!isFirebaseImage(plant.image)) {
    showPreview(getPlantImageUrl(plant, 240, 80), false);
    return;
  }
  showPreview("", false);
  try {
    const url = await loadFirebaseImageUrl(plant.image);
    if (id === previewId) showPreview(url, false);
  } catch (error) {
    console.error("Unable to load stored image:", error);
    if (id !== previewId) return;
    document.querySelector("#current-image").hidden = false;
    showPreviewError();
  }
}

async function selectImage(load) {
  const id = ++previewId;
  form.elements.removeImage.checked = false;
  showImageStatus("מכינים את התמונה...");
  const loading = load();
  selectedImage = loading;
  try {
    const { path, blob } = await loading;
    if (id !== previewId) return;
    showPreview(path || URL.createObjectURL(blob), true);
    if (blob) preview.dataset.temporary = "true";
    showImageStatus("התמונה מוכנה ותישמר עם הכרטיס.");
  } catch (error) {
    console.error("Unable to prepare image:", error);
    if (id !== previewId) return;
    await showCurrentImage();
    showImageStatus(imageErrorMessage(error), true);
  }
}

function imageErrorMessage(error) {
  return imageMessages[error.code] || "לא ניתן לעבד את התמונה. נסו תמונה אחרת.";
}

form.elements.image.addEventListener("change", () => {
  const file = form.elements.image.files[0];
  if (!file) {
    showCurrentImage();
    return;
  }
  form.elements.imageUrl.value = "";
  selectImage(async () => ({ blob: await prepareImage(file) }));
});

form.elements.imageUrl.addEventListener("change", () => {
  const address = form.elements.imageUrl.value.trim();
  if (!address) {
    showCurrentImage();
    return;
  }
  form.elements.image.value = "";
  selectImage(async () => isRepositoryImagePath(address)
    ? { path: address }
    : { blob: await prepareImage(await downloadImage(address)) });
});

document.querySelector("#cancel-image").addEventListener("click", showCurrentImage);

async function storeImage(blob) {
  if (!localUploads) return uploadFirebaseImage(blob, await getIdToken());
  const response = await fetch("/api/images", {
    method: "POST",
    headers: { "Content-Type": "application/octet-stream" },
    body: blob,
  });
  if (!response.ok) throw new Error(`Image upload failed: ${response.status}`);
  return (await response.json()).path;
}

async function removeStoredImage(image) {
  if (isFirebaseImage(image)) {
    await deleteFirebaseImage(image, await getIdToken());
    return;
  }
  const response = await fetch(image, { method: "DELETE" });
  if (!response.ok) throw new Error(`Image cleanup failed: ${response.status}`);
}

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
  showCurrentImage();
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
  if (saving || !authState.canEdit || !repositoryReady || (editId !== null && !editing)) return;
  const data = new FormData(form);
  const value = (key) => String(data.get(key) || "").trim();
  if (!value("nameHe")) {
    showMessage("יש להזין את שם הצמח.", true);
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
    image: form.elements.removeImage.checked ? "" : (editing?.image || ""),
  };
  const newImage = selectedImage;
  saving = true;
  updateFormAvailability();
  let uploadedPath = "";
  let failureMessage = "לא ניתן לשמור את הכרטיס. בדקו את נתוני הדפדפן ואת נתיב התמונה במאגר.";
  try {
    if (newImage) {
      const { path, blob } = await newImage;
      if (blob) {
        failureMessage = localUploads
          ? "לא ניתן להעלות את התמונה. ודאו שהשרת המקומי פועל ונסו שוב."
          : "לא ניתן להעלות את התמונה ל-Firebase. בדקו את החיבור ואת ההתחברות ונסו שוב.";
        showMessage("מעלים את התמונה...");
        uploadedPath = await storeImage(blob);
      }
      plant.image = path || uploadedPath;
    }
    failureMessage = "לא ניתן לשמור את הכרטיס בדפדפן. בדקו את הרשאות האחסון ואת נתיב התמונה ונסו שוב.";
    if (editing) {
      updatePlant(plant);
      uploadedPath = "";
      editing = plant;
      showCurrentImage();
      showMessage("השינויים נשמרו כטיוטה בדפדפן! חזרו למדריך וייצאו את האוסף לפרסום.");
    } else {
      saveCustomPlant(plant);
      uploadedPath = "";
      form.reset();
      showCurrentImage();
      showMessage("הכרטיס נשמר כטיוטה בדפדפן! חזרו למדריך וייצאו את האוסף לפרסום.");
    }
  } catch (error) {
    console.error("Unable to save plant:", error);
    let message = imageMessages[error.code] || failureMessage;
    if (uploadedPath) {
      try {
        await removeStoredImage(uploadedPath);
      } catch (cleanupError) {
        console.error("Unable to remove uploaded image:", cleanupError);
        message += ` התמונה נשארה באחסון: ${uploadedPath}`;
      }
    }
    showMessage(message, true);
  } finally {
    saving = false;
    updateFormAvailability();
  }
});
