import { firebaseConfig } from "./firebase-config.js";

const approvedEmails = new Set(["yoav.amenou@gmail.com", "amenou@gmail.com"]);
const isLocal = ["localhost", "127.0.0.1"].includes(location.hostname);
const firebaseParam = new URLSearchParams(location.search).get("firebase");
// Remember the choice for this tab, so it survives navigation between the guide and the editor.
if (isLocal && firebaseParam !== null) sessionStorage.setItem("plant-guide-firebase", firebaseParam);
const useFirebaseLocally = isLocal && sessionStorage.getItem("plant-guide-firebase") === "1";
const isConfigured = (!isLocal || useFirebaseLocally) && Object.values(firebaseConfig).every((value) =>
  typeof value === "string" && value.length > 0 && !value.startsWith("YOUR_")
);
let currentUser = null;
let deniedEmail = "";
let sdkPromise;

function getFirebase() {
  if (!isConfigured) return Promise.resolve(null);
  if (!sdkPromise) {
    sdkPromise = Promise.all([
      import("https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js"),
    ]).then(([appSdk, authSdk]) => {
      const app = appSdk.initializeApp(firebaseConfig);
      return { ...authSdk, auth: authSdk.getAuth(app) };
    });
  }
  return sdkPromise;
}

export function isFirebaseConfigured() {
  return isConfigured;
}

export function isLocalDevelopment() {
  return isLocal && !isConfigured;
}

export function observeAuth(callback) {
  if (!isConfigured) {
    currentUser = null;
    callback({
      configured: false,
      canEdit: isLocal,
      message: isLocal ? "" : "יש להגדיר את Firebase לפני הפעלת התחברות.",
    });
    return () => {};
  }

  let active = true;
  let unsubscribe;
  getFirebase().then(({ auth, onAuthStateChanged, signOut }) => {
    if (!active) return;
    unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user && (!user.emailVerified || !approvedEmails.has((user.email || "").toLowerCase()))) {
        deniedEmail = user.email || "";
        await signOut(auth);
        currentUser = null;
        callback({ configured: true, canEdit: false, message: "החשבון הזה אינו מורשה לעריכת המדריך." });
        return;
      }
      deniedEmail = "";
      currentUser = user;
      callback({
        configured: true,
        canEdit: Boolean(user),
        email: user?.email || "",
        message: user ? "" : deniedEmail ? "החשבון הזה אינו מורשה לעריכת המדריך." : "התחברו כדי לערוך את המדריך.",
      });
    });
  }).catch((error) => {
    console.error("Firebase Authentication could not start:", error);
    if (active) callback({ configured: true, canEdit: false, message: "לא ניתן להתחבר כרגע. בדקו את הגדרות Firebase." });
  });

  return () => {
    active = false;
    if (unsubscribe) unsubscribe();
  };
}

export async function signIn() {
  const firebase = await getFirebase();
  if (!firebase) throw new Error("Firebase is not configured");
  const provider = new firebase.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  await firebase.signInWithPopup(firebase.auth, provider);
}

export async function getIdToken() {
  if (!currentUser) throw new Error("Not signed in");
  return currentUser.getIdToken();
}

export async function signOut() {
  const firebase = await getFirebase();
  if (!firebase) return;
  await firebase.signOut(firebase.auth);
}

