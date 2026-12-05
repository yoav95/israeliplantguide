import { isFirebaseConfigured, observeAuth, signIn, signOut } from "./auth.js";

export function setupAuthControls(buttonId, statusId, onChange) {
  const button = document.getElementById(buttonId);
  const status = document.getElementById(statusId);
  let currentState = { configured: isFirebaseConfigured(), canEdit: false, message: "" };

  if (button) {
    button.hidden = !isFirebaseConfigured();
    button.addEventListener("click", async () => {
      button.disabled = true;
      try {
        if (currentState.canEdit) await signOut();
        else await signIn();
      } catch (error) {
        console.error("Google sign-in failed:", error);
        if (status) {
          status.textContent = "לא ניתן להתחבר. נסו שוב או בדקו את הגדרות Firebase.";
          status.hidden = false;
        }
      } finally {
        button.disabled = false;
      }
    });
  }

  return observeAuth((state) => {
    currentState = state;
    if (button) {
      button.hidden = !state.configured;
      button.textContent = state.canEdit ? "יציאה" : "כניסה עם Google";
      button.setAttribute("aria-label", state.canEdit ? `יציאה (${state.email})` : "כניסה עם חשבון Google");
    }
    if (status) {
      status.textContent = state.message;
      status.hidden = !state.message;
    }
    onChange(state);
  });
}
