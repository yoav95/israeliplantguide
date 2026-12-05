import { filterGroups, tags } from "./plants.js";
import { getPlantImageUrl, loadPlantCollection, saveCustomPlant, updatePlant } from "./plant-storage.js";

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
function showCurrentImage(plant) {
  const current = document.querySelector("#current-image");
  const preview = document.querySelector("#image-preview");
  const previewError = document.querySelector("#image-preview-error");
  current.hidden = !plant.image;
  preview.hidden = false;
  previewError.hidden = true;
  form.elements.removeImage.checked = false;
  if (plant.image) preview.src = getPlantImageUrl(plant, 240, 80);
  else preview.removeAttribute("src");
}

document.querySelector("#image-preview").addEventListener("error", () => {
  document.querySelector("#image-preview").hidden = true;
  document.querySelector("#image-preview-error").hidden = false;
});

if (editId !== null) {
  document.title = "עריכת כרטיס | מדריך צמחים";
  document.querySelector("#editor-title").textContent = "עריכת כרטיס צמח";
  document.querySelector("#editor-intro").textContent = "עדכנו את פרטי הצמח. רק שם הצמח הוא שדה חובה.";
  document.querySelector('button[type="submit"]').textContent = "שמירת השינויים";
  try {
    editing = loadPlantCollection().find((plant) => plant.id === editId);
    if (!editing) throw new Error("Plant not found");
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
  } catch (error) {
    console.error("Unable to load plant for editing:", error);
    form.querySelectorAll("input, textarea, select, button").forEach((control) => { control.disabled = true; });
    showMessage("לא ניתן לטעון את הכרטיס לעריכה. בדקו שהוא קיים ושנתוני האתר נגישים.", true);
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (editId !== null && !editing) return;
  const data = new FormData(form);
  const value = (key) => String(data.get(key) || "").trim();
  if (!value("nameHe")) {
    showMessage("יש להזין את שם הצמח.", true);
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
    image: editing && !form.elements.removeImage.checked ? editing.image : "",
  };
  const submit = form.querySelector('button[type="submit"]');
  submit.disabled = true;
  let uploadedPath = "";
  let failureMessage = "לא ניתן להעלות את התמונה. ודאו שהשרת המקומי פועל ונסו שוב.";
  try {
    if (image) {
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
    failureMessage = "לא ניתן לשמור את הכרטיס בדפדפן. בדקו את הרשאות האחסון ונסו שוב.";
    if (editing) {
      updatePlant(plant);
      uploadedPath = "";
      editing = plant;
      form.elements.image.value = "";
      showCurrentImage(plant);
      showMessage("השינויים נשמרו! ניתן לחזור למדריך כדי לראות אותם.");
    } else {
      saveCustomPlant(plant);
      uploadedPath = "";
      form.reset();
      showMessage("הכרטיס נשמר! ניתן לחזור למדריך כדי לראות אותו.");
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
    submit.disabled = false;
  }
});
